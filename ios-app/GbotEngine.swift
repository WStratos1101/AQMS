import Foundation

enum GbotCommandKind {
    case kill, killFor, hunt, attack, useSkill, cancelTarget, rest, provoke
    case join, moveToCell, walk, gotoPlayer
    case getDrop, loadShop, buy, sell, equip, bankTransfer, mapItem
    case acceptQuest, completeQuest
    case statement
    case label, gotoLabel, indexJump, delay, botDelay, setInt, setVar, clearTemp, packet, log, stop, logout, blank, unsupported
}

struct GbotQuest {
    let id: Int
    let itemId: Int?
}

struct GbotCommand {
    let kind: GbotCommandKind
    let rawType: String
    var monster: String = "*"
    var itemName: String = ""
    var quantity: Int = 1
    var isTempItem: Bool = false
    var skillIndex: Int = 1
    var mapName: String = ""
    var cell: String = "Enter"
    var pad: String = "Spawn"
    var x: Int = 0
    var y: Int = 0
    var playerName: String = ""
    var shopId: Int = 0
    var itemId: Int = 0
    var questId: Int = 0
    var questItemId: Int = -1
    var completeTry: Int = 1
    var reAccept: Bool = false
    var label: String = ""
    var indexDelta: Int = 1
    var indexUp: Bool = true
    var delayMs: Int = 500
    var packet: String = ""
    var forClient: Bool = false
    var transferFromBank: Bool = true
    var skillIndexExpr: String = ""
    var text: String = ""
    var value1: String = ""
    var value2: String = ""
    var intOp: Int = 0
}

struct GbotConfig {
    var author: String = ""
    var description: String = ""
    var botDelay: Int = 800
    var restartUponDeath: Bool = false
    var drops: [String] = []
    var quests: [GbotQuest] = []
    var commands: [GbotCommand] = []
}

struct GbotFileEntry: Identifiable, Hashable {
    let id: String
    let name: String
    let category: String
    let commandCount: Int
    let fileURL: URL
}

struct GbotManifestEntry: Decodable {
    let id: String
    let name: String
    let category: String?
    let commands: Int?
    let file: String
}

struct GbotManifest: Decodable {
    let count: Int?
    let gbots: [GbotManifestEntry]
}

enum GbotParser {
    static func parse(json: String) throws -> GbotConfig {
        let cleaned = stripTrailingCommas(json.trimmingCharacters(in: .whitespacesAndNewlines))
        guard let data = cleaned.data(using: .utf8),
              let root = try JSONSerialization.jsonObject(with: data, options: [.fragmentsAllowed]) as? [String: Any] else {
            throw NSError(domain: "GbotParser", code: 1, userInfo: [NSLocalizedDescriptionKey: "Invalid .gbot JSON"])
        }

        var cfg = GbotConfig()
        cfg.author = str(root["Author"])
        cfg.description = str(root["Description"])
        cfg.botDelay = int(root["BotDelay"], fallback: 800)
        cfg.restartUponDeath = bool(root["RestartUponDeath"])

        for d in unwrapArray(root["Drops"]) {
            let s = str(d)
            if !s.isEmpty { cfg.drops.append(s) }
        }
        for q in unwrapArray(root["Quests"]) {
            if let num = q as? NSNumber {
                cfg.quests.append(GbotQuest(id: num.intValue, itemId: nil))
            } else if let qd = q as? [String: Any] {
                let qid = int(qd["Id"] ?? qd["QuestID"] ?? qd["ID"])
                if qid > 0 {
                    let iid = qd["ItemId"] ?? qd["ItemID"]
                    cfg.quests.append(GbotQuest(id: qid, itemId: iid != nil ? int(iid) : nil))
                }
            }
        }
        for c in unwrapArray(root["Commands"]) {
            if let cd = c as? [String: Any] {
                cfg.commands.append(parseCommand(cd))
            }
        }
        return cfg
    }

    private static func parseCommand(_ el: [String: Any]) -> GbotCommand {
        let rawType = str(el["$type"])
        let shortType = extractShortType(rawType)
        let isStatement = rawType.localizedCaseInsensitiveContains(".Statements.")

        var cmd = GbotCommand(kind: .unsupported, rawType: shortType.isEmpty ? rawType : shortType)
        switch shortType {
        case "CmdKill":
            cmd = GbotCommand(kind: .kill, rawType: shortType)
            cmd.monster = str(el["Monster"], fallback: "*")
        case "CmdKillFor":
            cmd = GbotCommand(kind: .killFor, rawType: shortType)
            cmd.monster = str(el["Monster"], fallback: "*")
            cmd.itemName = str(el["ItemName"])
            cmd.quantity = max(1, int(el["Quantity"], fallback: 1))
            cmd.isTempItem = int(el["ItemType"]) == 1 || bool(el["IsTemp"])
        case "CmdShortHunt", "CmdQuestHunt", "CmdHunt":
            cmd = GbotCommand(kind: .hunt, rawType: shortType)
            cmd.monster = str(el["Monster"], fallback: "*")
            cmd.itemName = str(el["ItemName"])
            cmd.quantity = max(1, int(el["Quantity"], fallback: 1))
            cmd.isTempItem = int(el["ItemType"]) == 1 || bool(el["IsTemp"])
            cmd.mapName = str(el["Map"])
            cmd.cell = str(el["Cell"], fallback: "Enter")
            cmd.pad = str(el["Pad"], fallback: "Spawn")
        case "CmdAttack":
            cmd = GbotCommand(kind: .attack, rawType: shortType)
            cmd.monster = str(el["Monster"], fallback: "*")
        case "CmdUseSkill", "CmdUseSkill2":
            cmd = GbotCommand(kind: .useSkill, rawType: shortType)
            let rawSkillIdx = str((el["Skill"] as? [String: Any])?["Index"] ?? el["Index"], fallback: "1")
            cmd.skillIndexExpr = rawSkillIdx
            cmd.skillIndex = int(rawSkillIdx, fallback: 1)
            cmd.monster = str(el["Monster"], fallback: "*")
        case "CmdCancelTarget", "CmdCancelAutoAttack":
            cmd = GbotCommand(kind: .cancelTarget, rawType: shortType)
        case "CmdRest":
            cmd = GbotCommand(kind: .rest, rawType: shortType)
        case "CmdJoin":
            cmd = GbotCommand(kind: .join, rawType: shortType)
            cmd.mapName = str(el["Map"])
            cmd.cell = str(el["Cell"], fallback: "Enter")
            cmd.pad = str(el["Pad"], fallback: "Spawn")
        case "CmdMoveToCell":
            cmd = GbotCommand(kind: .moveToCell, rawType: shortType)
            cmd.cell = str(el["Cell"], fallback: "Enter")
            cmd.pad = str(el["Pad"], fallback: "Left")
        case "CmdWalk":
            cmd = GbotCommand(kind: .walk, rawType: shortType)
            cmd.x = int(el["X"])
            cmd.y = int(el["Y"])
        case "CmdGotoPlayer":
            cmd = GbotCommand(kind: .gotoPlayer, rawType: shortType)
            cmd.playerName = str(el["PlayerName"])
        case "CmdGetDrop":
            cmd = GbotCommand(kind: .getDrop, rawType: shortType)
            cmd.itemName = str(el["ItemName"])
        case "CmdLoadShop", "CmdLoad":
            cmd = GbotCommand(kind: .loadShop, rawType: shortType)
            cmd.shopId = int(el["ShopId"])
        case "CmdBuy", "CmdBuyFast":
            cmd = GbotCommand(kind: .buy, rawType: shortType)
            cmd.itemName = str(el["ItemName"])
            cmd.quantity = max(1, int(el["Quantity"] ?? el["Qty"], fallback: 1))
        case "CmdSell":
            cmd = GbotCommand(kind: .sell, rawType: shortType)
            cmd.itemName = str(el["ItemName"])
        case "CmdProvoke", "CmdToggleProvoke":
            cmd = GbotCommand(kind: .provoke, rawType: shortType)
        case "CmdSetFPS":
            cmd = GbotCommand(kind: .blank, rawType: shortType)
        case "CmdEquip":
            cmd = GbotCommand(kind: .equip, rawType: shortType)
            cmd.itemName = str(el["ItemName"])
        case "CmdBankTransfer":
            cmd = GbotCommand(kind: .bankTransfer, rawType: shortType)
            cmd.itemName = str(el["ItemName"])
            cmd.transferFromBank = bool(el["TransferFromBank"], fallback: true)
        case "CmdMapItem":
            cmd = GbotCommand(kind: .mapItem, rawType: shortType)
            cmd.itemId = int(el["ItemId"])
        case "CmdAcceptQuest":
            cmd = GbotCommand(kind: .acceptQuest, rawType: shortType)
            let q = el["Quest"] as? [String: Any]
            cmd.questId = int(q?["QuestID"] ?? q?["Id"] ?? q?["ID"] ?? el["QuestID"] ?? el["QuestId"] ?? el["Id"])
        case "CmdCompleteQuest":
            cmd = GbotCommand(kind: .completeQuest, rawType: shortType)
            let q = el["Quest"] as? [String: Any]
            cmd.questId = int(q?["QuestID"] ?? q?["Id"] ?? q?["ID"] ?? el["QuestID"] ?? el["QuestId"] ?? el["Id"])
            cmd.questItemId = int(q?["ItemId"] ?? q?["ItemID"] ?? el["ItemId"], fallback: -1)
            cmd.completeTry = max(1, min(5, int(el["CompleteTry"], fallback: 1)))
            cmd.delayMs = max(300, int(el["Delay"], fallback: 750))
            cmd.reAccept = bool(el["ReAccept"], fallback: false)
        case "CmdLabel":
            cmd = GbotCommand(kind: .label, rawType: shortType)
            cmd.label = str(el["Name"] ?? el["Label"])
        case "CmdGotoLabel":
            cmd = GbotCommand(kind: .gotoLabel, rawType: shortType)
            cmd.label = str(el["Label"] ?? el["Name"])
        case "CmdIndex":
            cmd = GbotCommand(kind: .indexJump, rawType: shortType)
            cmd.indexDelta = max(1, int(el["Index"], fallback: 1))
            let dir = str(el["Type"]).lowercased()
            cmd.indexUp = (dir == "0" || dir == "up" || int(el["Type"]) == 0)
        case "CmdDelay":
            cmd = GbotCommand(kind: .delay, rawType: shortType)
            cmd.delayMs = max(50, int(el["Delay"], fallback: 500))
        case "CmdBotDelay":
            cmd = GbotCommand(kind: .botDelay, rawType: shortType)
            cmd.delayMs = max(50, int(el["Delay"], fallback: 500))
        case "CmdInt":
            cmd = GbotCommand(kind: .setInt, rawType: shortType)
            cmd.value1 = str(el["Int"])
            cmd.value2 = str(el["Value"], fallback: "0")
            cmd.intOp = int(el["type"], fallback: 0)
        case "CmdSetVar":
            cmd = GbotCommand(kind: .setVar, rawType: shortType)
            cmd.value1 = str(el["Value1"])
            cmd.value2 = str(el["Value2"])
        case "CmdClearTemp":
            cmd = GbotCommand(kind: .clearTemp, rawType: shortType)
        case "CmdPacket":
            cmd = GbotCommand(kind: .packet, rawType: shortType)
            cmd.packet = str(el["Packet"])
            cmd.forClient = bool(el["ForClient"])
            cmd.delayMs = max(200, int(el["Delay"], fallback: 1000))
        case "CmdLog":
            cmd = GbotCommand(kind: .log, rawType: shortType)
            cmd.text = str(el["Text"])
        case "CmdStop":
            cmd = GbotCommand(kind: .stop, rawType: shortType)
        case "CmdLogout":
            cmd = GbotCommand(kind: .logout, rawType: shortType)
        case "CmdBlank", "CmdBlank2", "CmdBlank3":
            cmd = GbotCommand(kind: .blank, rawType: shortType)
        default:
            if isStatement {
                cmd = GbotCommand(kind: .statement, rawType: shortType)
                cmd.value1 = str(el["Value1"])
                cmd.value2 = str(el["Value2"])
            }
        }
        return cmd
    }

    private static func extractShortType(_ raw: String) -> String {
        let beforeComma = raw.split(separator: ",", maxSplits: 1).first.map(String.init) ?? raw
        return beforeComma.split(separator: ".").last.map(String.init) ?? beforeComma
    }

    private static func unwrapArray(_ val: Any?) -> [Any] {
        if let arr = val as? [Any] { return arr }
        if let dict = val as? [String: Any], let vals = dict["$values"] as? [Any] { return vals }
        return []
    }

    private static func str(_ val: Any?, fallback: String = "") -> String {
        if let s = val as? String { return s }
        if let n = val as? NSNumber { return n.stringValue }
        return fallback
    }

    private static func int(_ val: Any?, fallback: Int = 0) -> Int {
        if let n = val as? NSNumber { return n.intValue }
        if let s = val as? String, let v = Int(s) { return v }
        return fallback
    }

    private static func bool(_ val: Any?, fallback: Bool = false) -> Bool {
        if let b = val as? Bool { return b }
        if let n = val as? NSNumber { return n.boolValue }
        if let s = val as? String { return s.lowercased() == "true" || s == "1" }
        return fallback
    }

    private static func stripTrailingCommas(_ s: String) -> String {
        s.replacingOccurrences(of: ",\\s*([}\\]])", with: "$1", options: .regularExpression)
    }
}

enum GbotTargetMode: String, CaseIterable, Identifiable {
    case visual = "Visual"
    case skadiSquad = "SKADI Squad"
    var id: String { rawValue }
}

final class GbotManager: ObservableObject {
    @Published var files: [GbotFileEntry] = []
    @Published var isRunning: Bool = false
    @Published var activeName: String = ""
    @Published var targetMode: GbotTargetMode = .visual

    private unowned let bridge: PlayerBridge
    private let gbotDir: URL
    private let bundledGbotDir: URL?
    private let runner = BotRunController()

    private func isCancelled(_ runID: UUID) -> Bool { runner.isCancelled(runID) }
    private func callOnBackend<T>(_ backend: BotBackend, _ block: () -> T) -> T { runner.callOnBackend(backend, block) }
    private func sleepInterruptible(_ ms: Int, runID: UUID) { runner.sleepInterruptible(ms, runID: runID) }

    init(bridge: PlayerBridge) {
        self.bridge = bridge
        let fm = FileManager.default
        let appSupport = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
        self.gbotDir = appSupport.appendingPathComponent("AQMS/gbots", isDirectory: true)
        self.bundledGbotDir = Bundle.main.resourceURL?.appendingPathComponent("gbots-bundle", isDirectory: true)
        try? fm.createDirectory(at: gbotDir, withIntermediateDirectories: true)
        seedSamplesIfNeeded()
        reloadFiles()
    }

    private func seedSamplesIfNeeded() {
        let samples: [(String, String)] = [
            ("01_current_cell_farm.gbot", """
            {
              "Author": "AQMS",
              "Description": "Farm current cell using Skill 1-4",
              "BotDelay": 500,
              "Commands": [
                { "$type": "Grimoire.Botting.Commands.Combat.CmdKill, Grimoire", "Monster": "*" }
              ]
            }
            """),
            ("02_battleundera_quest.gbot", """
            {
              "Author": "AQMS",
              "Description": "Join battleundera r2 and farm quest 2060",
              "BotDelay": 600,
              "Quests": [{ "Id": 2060 }],
              "Commands": [
                { "$type": "Grimoire.Botting.Commands.Map.CmdJoin, Grimoire", "Map": "battleundera", "Cell": "r2", "Pad": "Left" },
                { "$type": "Grimoire.Botting.Commands.Quest.CmdAcceptQuest, Grimoire", "Quest": { "Id": 2060 } },
                { "$type": "Grimoire.Botting.Commands.Combat.CmdKill, Grimoire", "Monster": "*" },
                { "$type": "Grimoire.Botting.Commands.Quest.CmdCompleteQuest, Grimoire", "Quest": { "Id": 2060 } }
              ]
            }
            """)
        ]
        let fm = FileManager.default
        for (name, body) in samples {
            let url = gbotDir.appendingPathComponent(name)
            if !fm.fileExists(atPath: url.path) {
                try? body.write(to: url, atomically: true, encoding: .utf8)
            }
        }
    }

    static let hideArmyBots = true

    func reloadFiles() {
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            guard let self else { return }
            let fm = FileManager.default
            var byId: [String: GbotFileEntry] = [:]

            if let bDir = self.bundledGbotDir {
                let manifestURL = bDir.appendingPathComponent("manifest.json")
                if let data = try? Data(contentsOf: manifestURL),
                   let manifest = try? JSONDecoder().decode(GbotManifest.self, from: data) {
                    for e in manifest.gbots {
                        let cat = e.category ?? "General"
                        if Self.hideArmyBots && (cat.lowercased().contains("army") || e.name.lowercased().contains("army")) {
                            continue
                        }
                        let url = bDir.appendingPathComponent(e.file)
                        byId[e.id] = GbotFileEntry(
                            id: e.id,
                            name: e.name,
                            category: cat,
                            commandCount: e.commands ?? 0,
                            fileURL: url
                        )
                    }
                }
            }

            let urls = ((try? fm.contentsOfDirectory(at: self.gbotDir, includingPropertiesForKeys: nil)) ?? [])
                .filter { $0.pathExtension.lowercased() == "gbot" }
            for url in urls {
                let count = (try? String(contentsOf: url, encoding: .utf8))
                    .flatMap { try? GbotParser.parse(json: $0).commands.count } ?? 0
                let id = "Local/\(url.lastPathComponent)"
                byId[id] = GbotFileEntry(
                    id: id,
                    name: url.deletingPathExtension().lastPathComponent,
                    category: "Quick",
                    commandCount: count,
                    fileURL: url
                )
            }

            let sorted = byId.values.sorted {
                if $0.category == "Quick" && $1.category != "Quick" { return true }
                if $1.category == "Quick" && $0.category != "Quick" { return false }
                if $0.category != $1.category { return $0.category < $1.category }
                return $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending
            }
            DispatchQueue.main.async {
                self.files = sorted
                self.bridge.objectWillChange.send()
            }
        }
    }

    func importGbot(from url: URL) {
        let accessed = url.startAccessingSecurityScopedResource()
        defer { if accessed { url.stopAccessingSecurityScopedResource() } }
        guard let text = try? String(contentsOf: url, encoding: .utf8) else {
            bridge.appendLog("[Gbot] Failed to read \(url.lastPathComponent)")
            return
        }
        guard (try? GbotParser.parse(json: text)) != nil else {
            bridge.appendLog("[Gbot] Invalid .gbot file: \(url.lastPathComponent)")
            return
        }
        let dest = gbotDir.appendingPathComponent(url.lastPathComponent)
        try? text.write(to: dest, atomically: true, encoding: .utf8)
        bridge.appendLog("[Gbot] Imported \(url.lastPathComponent)")
        reloadFiles()
    }

    func run(entry: GbotFileEntry) {
        stop()
        if bridge.scriptEngine.isRunning {
            bridge.scriptEngine.stop()
        }
        guard let text = try? String(contentsOf: entry.fileURL, encoding: .utf8),
              let cfg = try? GbotParser.parse(json: text) else {
            bridge.appendLog("[Gbot] Parse error: \(entry.name)")
            return
        }

        let backends: [BotBackend]
        if targetMode == .visual {
            backends = [bridge.bot]
        } else {
            bridge.skadiManager.stopAll()
            bridge.skadiManager.mode = .gbot
            bridge.skadiManager.connectAll()
            backends = bridge.skadiManager.slots
        }

        guard !backends.isEmpty else {
            bridge.appendLog("[Gbot] No target account available")
            return
        }

        let runID = runner.beginNewRun()
        let setStartState = {
            self.isRunning = true
            self.activeName = entry.name
            self.bridge.objectWillChange.send()
            self.bridge.appendLog("[Gbot] Started \(entry.name) on \(backends.count) target(s)")
        }
        if Thread.isMainThread { setStartState() } else { DispatchQueue.main.async(execute: setStartState) }

        let group = DispatchGroup()
        for backend in backends {
            group.enter()
            let t = Thread { [weak self] in
                defer { group.leave() }
                autoreleasepool {
                    self?.executeLoop(config: cfg, backend: backend, runID: runID)
                }
            }
            t.name = "AQMS Gbot (\(backend.backendLabel))"
            t.qualityOfService = .utility
            t.start()
        }

        group.notify(queue: .main) { [weak self] in
            guard let self else { return }
            if self.runner.clearRunIfMatching(runID) {
                self.isRunning = false
                self.activeName = ""
                self.bridge.scriptDropWhitelist.removeAll()
                self.bridge.appendLog("[Gbot] Finished \(entry.name)")
            }
        }
    }

    func stop() {
        let wasRunning = runner.cancelActiveRun()

        let resetUI = {
            guard !self.runner.hasActiveRun else { return }
            let hadUIState = self.isRunning || !self.activeName.isEmpty
            self.isRunning = false
            self.activeName = ""
            self.bridge.scriptDropWhitelist.removeAll()
            self.bridge.bot.cancelTarget()
            for slot in self.bridge.skadiManager.slots {
                slot.cancelTarget()
            }
            if wasRunning || hadUIState {
                self.bridge.appendLog("[Gbot] Stopped.")
            }
        }
        if Thread.isMainThread { resetUI() } else { DispatchQueue.main.async(execute: resetUI) }
    }

    static func normalizeMapName(_ map: String) -> String {
        let trimmed = map.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if let dash = trimmed.lastIndex(of: "-") {
            let suffix = trimmed[trimmed.index(after: dash)...]
            if !suffix.isEmpty && (suffix.allSatisfy(\.isNumber) || suffix.hasPrefix("1e9")) {
                return String(trimmed[..<dash])
            }
        }
        return trimmed
    }

    static func rewritePacketRoomId(_ packet: String, liveRoomId: Int?) -> String {
        guard packet.lowercased().hasPrefix("%xt%zm%") else { return packet }
        var parts = packet.split(separator: "%", omittingEmptySubsequences: false).map(String.init)
        guard parts.count >= 6 else { return packet }
        let action = parts[3].lowercased()
        if action == "gar" || action == "restrequest" { return packet }
        if Int(parts[4]) != nil {
            if let rid = liveRoomId, rid > 0 {
                parts[4] = String(rid)
                return parts.joined(separator: "%")
            } else if liveRoomId == nil {
                parts[4] = "-1e9"
                return parts.joined(separator: "%")
            }
        }
        return packet
    }

    static func resolveVars(_ input: String, playerName: String, strVars: [String: String], intVars: [String: Int]) -> String {
        guard !input.isEmpty else { return "" }
        var result = input.replacingOccurrences(of: "{PLAYERNAME}", with: playerName, options: .caseInsensitive)
        for _ in 0..<5 {
            guard result.contains("[") else { break }
            let prev = result
            var out = ""
            var i = result.startIndex
            while i < result.endIndex {
                guard let open = result[i...].firstIndex(of: "[") else {
                    out += result[i...]
                    break
                }
                out += result[i..<open]
                let afterOpen = result.index(after: open)
                guard let close = result[afterOpen...].firstIndex(of: "]") else {
                    out += result[open...]
                    break
                }
                let key = String(result[afterOpen..<close]).lowercased()
                if let sv = strVars[key] {
                    out += sv
                } else if let iv = intVars[key] {
                    out += String(iv)
                } else {
                    out += String(result[open...close])
                }
                i = result.index(after: close)
            }
            result = out
            if result == prev { break }
        }
        return result
            .replacingOccurrences(of: "\u{2018}", with: "'")
            .replacingOccurrences(of: "\u{2019}", with: "'")
            .replacingOccurrences(of: "\u{201C}", with: "\"")
            .replacingOccurrences(of: "\u{201D}", with: "\"")
            .trimmingCharacters(in: .whitespacesAndNewlines)
    }

    private func executeLoop(config: GbotConfig, backend: BotBackend, runID: UUID) {
        guard !config.commands.isEmpty else { return }
        let labelIndex: [String: Int] = Dictionary(
            config.commands.enumerated().compactMap { idx, cmd in
                cmd.kind == .label && !cmd.label.isEmpty ? (cmd.label.lowercased(), idx) : nil
            },
            uniquingKeysWith: { first, _ in first }
        )

        if !config.drops.isEmpty && !backend.isRawTcp {
            DispatchQueue.main.async { [weak self] in
                self?.bridge.scriptDropWhitelist = Set(config.drops.map { $0.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() })
            }
        }
        if !config.quests.isEmpty {
            callOnBackend(backend) { backend.loadQuests(config.quests.map { $0.id }) }
        }

        var idx = 0
        var activeBotDelay = config.botDelay
        let minDelay = backend.isRawTcp ? 250 : 120
        var intVars: [String: Int] = [:]
        var strVars: [String: String] = [:]
        var lastMapMoveTime: TimeInterval = 0
        var lastPacketTime: TimeInterval = 0
        var lastDropRejectTime: TimeInterval = 0

        let enforceGap: (inout TimeInterval, Double) -> Void = { last, minSec in
            let now = Date().timeIntervalSinceReferenceDate
            let diff = now - last
            if last > 0 && diff < minSec {
                self.sleepInterruptible(Int((minSec - diff) * 1000.0), runID: runID)
            }
            last = Date().timeIntervalSinceReferenceDate
        }

        while !isCancelled(runID) {
            if idx < 0 || idx >= config.commands.count { idx = 0 }

            let ready = callOnBackend(backend) { backend.isLoggedIn && !backend.mapName.isEmpty }
            if !ready {
                sleepInterruptible(1000, runID: runID)
                continue
            }

            if config.restartUponDeath && !callOnBackend(backend, { backend.alive }) {
                sleepInterruptible(3000, runID: runID)
                idx = 0
                continue
            }

            let player = callOnBackend(backend) { backend.username }
            let resolve: (String) -> String = { raw in
                Self.resolveVars(raw, playerName: player, strVars: strVars, intVars: intVars)
            }

            let cmd = config.commands[idx]
            var nextIdx = idx + 1
            var stopNow = false

            switch cmd.kind {
            case .join:
                let resolvedMap = resolve(cmd.mapName)
                let resolvedCell = resolve(cmd.cell)
                let resolvedPad = resolve(cmd.pad)
                let curMap = Self.normalizeMapName(callOnBackend(backend) { backend.mapName })
                let targetMap = Self.normalizeMapName(resolvedMap)
                if !targetMap.isEmpty && !targetMap.contains("[") && curMap != targetMap {
                    enforceGap(&lastMapMoveTime, 1.8)
                    guard !isCancelled(runID) else { break }
                    bridge.appendLog("[Gbot] Joining \(resolvedMap) (\(resolvedCell.isEmpty ? "Enter" : resolvedCell))")
                    callOnBackend(backend) {
                        backend.join(resolvedMap, cell: resolvedCell.isEmpty ? "Enter" : resolvedCell, pad: resolvedPad.isEmpty ? "Spawn" : resolvedPad)
                    }

                    var waited = 0
                    while !isCancelled(runID) && waited < 4500 {
                        sleepInterruptible(300, runID: runID)
                        waited += 300
                        let nowMap = Self.normalizeMapName(callOnBackend(backend) { backend.mapName })
                        if nowMap == targetMap { break }
                    }
                }
            case .moveToCell:
                let c = resolve(cmd.cell)
                let p = resolve(cmd.pad)
                if !c.isEmpty && !c.contains("[") {
                    callOnBackend(backend) { backend.jump(cell: c, pad: p.isEmpty ? "Left" : p) }
                    sleepInterruptible(450, runID: runID)
                }
            case .walk:
                callOnBackend(backend) { backend.walkTo(x: cmd.x, y: cmd.y, speed: 8) }
            case .gotoPlayer:
                let targetPlayer = resolve(cmd.playerName)
                if !targetPlayer.isEmpty {
                    enforceGap(&lastMapMoveTime, 1.8)
                    callOnBackend(backend) { backend.gotoPlayer(targetPlayer) }
                    sleepInterruptible(1200, runID: runID)
                }
            case .kill, .attack:
                let mon = resolve(cmd.monster)
                killOne(monster: mon.isEmpty ? "*" : mon, backend: backend, runID: runID)
            case .killFor, .hunt:
                let resolvedMap = resolve(cmd.mapName)
                if !resolvedMap.isEmpty && !resolvedMap.contains("[") {
                    let curMap = Self.normalizeMapName(callOnBackend(backend) { backend.mapName })
                    let targetMap = Self.normalizeMapName(resolvedMap)
                    if curMap != targetMap {
                        enforceGap(&lastMapMoveTime, 1.8)
                        let rc = resolve(cmd.cell)
                        let rp = resolve(cmd.pad)
                        callOnBackend(backend) { backend.join(resolvedMap, cell: rc.isEmpty ? "Enter" : rc, pad: rp.isEmpty ? "Spawn" : rp) }
                        sleepInterruptible(1800, runID: runID)
                    }
                }
                let mon = resolve(cmd.monster)
                let item = resolve(cmd.itemName)
                while !isCancelled(runID) {
                    let have = callOnBackend(backend) {
                        cmd.isTempItem ? backend.tempInventoryQuantity(item) : backend.inventoryQuantity(item)
                    }
                    if !item.isEmpty && have >= cmd.quantity { break }
                    killOne(monster: mon.isEmpty ? "*" : mon, backend: backend, runID: runID)
                    if item.isEmpty { break }
                }
            case .useSkill:
                let mon = resolve(cmd.monster)
                let resolvedSkill = Int(resolve(cmd.skillIndexExpr)) ?? cmd.skillIndex
                callOnBackend(backend) {
                    if !mon.isEmpty && mon != "*" {
                        _ = backend.attack(name: mon)
                    } else if !backend.inCombat {
                        _ = backend.attack(name: "*")
                    }
                    _ = backend.useSkill(index: resolvedSkill)
                }
            case .cancelTarget:
                callOnBackend(backend) { backend.cancelTarget() }
            case .rest:
                callOnBackend(backend) { backend.rest() }
                sleepInterruptible(1200, runID: runID)
            case .getDrop:
                let item = resolve(cmd.itemName)
                if !item.isEmpty {
                    callOnBackend(backend) { backend.pickupDrop(item) }
                }
            case .loadShop:
                enforceGap(&lastPacketTime, 0.65)
                callOnBackend(backend) { backend.loadShop(cmd.shopId) }
                sleepInterruptible(700, runID: runID)
            case .buy:
                let item = resolve(cmd.itemName)
                if !item.isEmpty {
                    enforceGap(&lastPacketTime, 0.65)
                    callOnBackend(backend) { backend.buyItem(name: item, quantity: cmd.quantity) }
                }
            case .sell:
                let item = resolve(cmd.itemName)
                if !item.isEmpty && !item.contains("[") {
                    enforceGap(&lastPacketTime, 0.65)
                    callOnBackend(backend) {
                        if let visual = backend as? SkuaBotAPI {
                            visual.sellItem(item)
                        }
                    }
                    sleepInterruptible(450, runID: runID)
                }
            case .provoke:

                callOnBackend(backend) {
                    if !backend.inCombat && !backend.availableMonsters().filter({ $0.alive }).isEmpty {
                        _ = backend.attack(name: "*")
                    }
                }
            case .equip:
                let item = resolve(cmd.itemName)
                if !item.isEmpty && !item.contains("[") {
                    callOnBackend(backend) { backend.equipItem(item) }
                    sleepInterruptible(500, runID: runID)
                }
            case .bankTransfer:
                let item = resolve(cmd.itemName)
                if !item.isEmpty && !item.contains("[") {
                    enforceGap(&lastPacketTime, 0.65)
                    callOnBackend(backend) {
                        if let visual = backend as? SkuaBotAPI {
                            if cmd.transferFromBank {
                                visual.bankToInventory(item)
                            } else {
                                visual.inventoryToBank(item)
                            }
                        }
                    }
                    sleepInterruptible(600, runID: runID)
                }
            case .mapItem:
                enforceGap(&lastPacketTime, 0.65)
                callOnBackend(backend) { backend.getMapItem(cmd.itemId) }
            case .acceptQuest:
                if cmd.questId > 0 {
                    let alreadyActive = callOnBackend(backend) { backend.isQuestInProgress(cmd.questId) }
                    if !alreadyActive {
                        if let visual = backend as? SkuaBotAPI {
                            let loaded = callOnBackend(backend) { visual.isQuestLoaded(cmd.questId) }
                            if !loaded {
                                enforceGap(&lastPacketTime, 0.75)
                                callOnBackend(backend) { visual.loadQuests([cmd.questId]) }
                                sleepInterruptible(850, runID: runID)
                            }
                        }
                        for attempt in 0..<5 {
                            guard !isCancelled(runID) else { break }
                            let active = callOnBackend(backend) { backend.isQuestInProgress(cmd.questId) }
                            if active { break }
                            enforceGap(&lastPacketTime, 0.85)
                            callOnBackend(backend) {
                                if let visual = backend as? SkuaBotAPI {
                                    if attempt == 0 && visual.isQuestLoaded(cmd.questId) {
                                        visual.acceptQuest(cmd.questId)
                                    } else {
                                        visual.acceptQuestPacket(cmd.questId)
                                    }
                                } else {
                                    backend.acceptQuest(cmd.questId)
                                }
                            }
                            var waited = 0
                            while !isCancelled(runID) && waited < 900 {
                                sleepInterruptible(180, runID: runID)
                                waited += 180
                                if callOnBackend(backend, { backend.isQuestInProgress(cmd.questId) }) { break }
                            }
                        }
                    }
                }
            case .completeQuest:
                if cmd.questId > 0 {
                    let tries = max(cmd.completeTry, 2)
                    for attempt in 0..<tries {
                        guard !isCancelled(runID) else { break }
                        enforceGap(&lastPacketTime, 0.75)
                        callOnBackend(backend) {
                            if let visual = backend as? SkuaBotAPI {
                                if attempt == 0 {
                                    visual.completeQuest(cmd.questId, itemId: cmd.questItemId, special: false)
                                } else {
                                    visual.completeQuestPacket(cmd.questId, itemId: cmd.questItemId, special: false, turnIns: 1)
                                }
                            } else {
                                backend.completeQuest(cmd.questId, itemId: cmd.questItemId, special: false)
                            }
                        }
                        sleepInterruptible(max(700, cmd.delayMs), runID: runID)
                        let stillInProg = callOnBackend(backend) { backend.isQuestInProgress(cmd.questId) }
                        if !stillInProg {
                            bridge.appendLog("[Gbot] Turned in quest #\(cmd.questId)")
                            break
                        }
                    }
                    if cmd.reAccept && !isCancelled(runID) {
                        enforceGap(&lastPacketTime, 0.65)
                        callOnBackend(backend) { backend.ensureAccept(cmd.questId) }
                        sleepInterruptible(500, runID: runID)
                    }
                }
            case .statement:
                let ok = evaluateStatement(cmd, backend: backend, player: player, strVars: strVars, intVars: intVars)
                nextIdx = ok ? idx + 1 : idx + 2
            case .gotoLabel:
                let targetLabel = resolve(cmd.label).lowercased()
                if let target = labelIndex[targetLabel] {
                    nextIdx = target
                }
            case .indexJump:
                let target = cmd.indexUp ? (idx - cmd.indexDelta) : (idx + cmd.indexDelta)
                nextIdx = max(0, min(config.commands.count - 1, target))
            case .delay:
                sleepInterruptible(cmd.delayMs, runID: runID)
            case .botDelay:
                activeBotDelay = max(minDelay, cmd.delayMs)
            case .setInt:
                let key = cmd.value1.lowercased()
                let delta = Int(resolve(cmd.value2)) ?? 0
                switch cmd.intOp {
                case 0: intVars[key] = delta
                case 1: intVars[key, default: 0] += delta
                case 2: intVars[key, default: 0] -= delta
                default: intVars[key] = delta
                }
            case .setVar:
                strVars[cmd.value1.lowercased()] = resolve(cmd.value2)
            case .clearTemp:
                strVars.removeAll()
                intVars.removeAll()
            case .packet:
                let resolvedPkt = resolve(cmd.packet)
                if !resolvedPkt.isEmpty {
                    if cmd.forClient {
                        callOnBackend(backend) {
                            if let visual = backend as? SkuaBotAPI {
                                visual.sendClientPacket(resolvedPkt)
                            }
                        }
                    } else {
                        enforceGap(&lastPacketTime, 0.65)
                        callOnBackend(backend) {
                            let liveRoom: Int? = (backend as? SkuaBotAPI)?.roomId
                            let rewritten = Self.rewritePacketRoomId(resolvedPkt, liveRoomId: liveRoom)
                            backend.sendPacket(rewritten)
                        }
                    }
                    sleepInterruptible(max(300, cmd.delayMs), runID: runID)
                }
            case .log:
                bridge.appendLog("[Gbot] \(resolve(cmd.text))")
            case .stop:
                stopNow = true
            case .logout:
                callOnBackend(backend) { backend.logout() }
                stopNow = true
            case .label, .blank, .unsupported:
                break
            }

            if !config.drops.isEmpty {
                let now = Date().timeIntervalSinceReferenceDate
                if now - lastDropRejectTime >= 2.0 {
                    lastDropRejectTime = now
                    callOnBackend(backend) { backend.rejectDropsExcept(config.drops) }
                }
            }

            if stopNow { break }
            idx = nextIdx
            switch cmd.kind {
            case .blank, .label, .setVar, .setInt, .clearTemp, .botDelay:
                break
            default:
                sleepInterruptible(max(minDelay, activeBotDelay), runID: runID)
            }
        }
    }

    private func killOne(monster: String, backend: BotBackend, runID: UUID) {
        let target = monster.isEmpty ? "*" : monster
        var tries = 0
        while !isCancelled(runID) && tries < 90 {
            let state: (alivePlayer: Bool, aliveTarget: Bool) = callOnBackend(backend) {
                guard backend.alive else { return (false, true) }
                let mons = backend.availableMonsters().filter { $0.alive }
                let match = (target == "*")
                    ? !mons.isEmpty
                    : mons.contains { $0.name.localizedCaseInsensitiveContains(target) }
                if match {
                    _ = backend.attack(name: target)
                    let rotation = backend.isRawTcp ? [1, 2, 3, 4] : self.bridge.activeSkillIndices()
                    backend.useSkillRotation(rotation)
                }
                return (true, match)
            }
            if !state.alivePlayer {
                sleepInterruptible(1200, runID: runID)
                tries += 1
                continue
            }
            if !state.aliveTarget { break }
            sleepInterruptible(380, runID: runID)
            tries += 1
        }
    }

    private func evaluateStatement(_ cmd: GbotCommand, backend: BotBackend, player: String, strVars: [String: String], intVars: [String: Int]) -> Bool {
        let v1 = Self.resolveVars(cmd.value1, playerName: player, strVars: strVars, intVars: intVars)
        let v2 = Self.resolveVars(cmd.value2, playerName: player, strVars: strVars, intVars: intVars)
        return callOnBackend(backend) {
            let qty = (v2 == "*" || v2.isEmpty) ? 1 : max(1, Int(v2) ?? 1)
            let qid = Int(v1) ?? 0
            switch cmd.rawType {
            case "CmdInInventory":
                return !v1.isEmpty && backend.inventoryContains(v1, quantity: qty)
            case "CmdNotInInventory":
                return v1.isEmpty || !backend.inventoryContains(v1, quantity: qty)
            case "CmdInBank":
                if let visual = backend as? SkuaBotAPI {
                    return !v1.isEmpty && visual.bankContains(v1, quantity: qty)
                }
                return false
            case "CmdNotInBankAndInvent":
                let inInv = !v1.isEmpty && backend.inventoryContains(v1, quantity: qty)
                let inBank = (backend as? SkuaBotAPI)?.bankContains(v1, quantity: qty) ?? false
                return !inInv && !inBank
            case "CmdInTemp":
                return !v1.isEmpty && backend.tempInventoryQuantity(v1) >= qty
            case "CmdNotInTemp":
                return v1.isEmpty || backend.tempInventoryQuantity(v1) < qty
            case "CmdMapIs":
                return Self.normalizeMapName(backend.mapName) == Self.normalizeMapName(v1)
            case "CmdMapIsNot":
                return Self.normalizeMapName(backend.mapName) != Self.normalizeMapName(v1)
            case "CmdCellIs":
                return backend.cell.caseInsensitiveCompare(v1) == .orderedSame
            case "CmdCellIsNot":
                return backend.cell.caseInsensitiveCompare(v1) != .orderedSame
            case "CmdMonsterInRoom":
                return backend.availableMonsters().contains { $0.alive && (v1 == "*" || $0.name.localizedCaseInsensitiveContains(v1)) }
            case "CmdMonsterNotInRoom":
                return !backend.availableMonsters().contains { $0.alive && (v1 == "*" || $0.name.localizedCaseInsensitiveContains(v1)) }
            case "CmdQuestCompleted":
                return qid > 0 && backend.canCompleteQuest(qid)
            case "CmdQuestNotCompleted":
                return qid <= 0 || !backend.canCompleteQuest(qid)
            case "CmdQuestInProgress":
                return qid > 0 && backend.isQuestInProgress(qid)
            case "CmdQuestNotInProgress":
                return qid <= 0 || !backend.isQuestInProgress(qid)
            case "CmdQuestAvailable":
                return true
            case "CmdQuestNotAvailable":
                return false
            case "CmdHealthLessThan":
                return backend.health < (Int(v1) ?? 0)
            case "CmdHealthGreaterThan":
                return backend.health > (Int(v1) ?? 0)
            case "CmdManaLessThan":
                return backend.mana < (Int(v1) ?? 0)
            case "CmdGoldLessThan":
                let gold = (backend as? SkuaBotAPI)?.gold ?? 0
                return gold < (Int(v1) ?? 0)
            case "CmdGoldGreaterThan":
                let gold = (backend as? SkuaBotAPI)?.gold ?? 0
                return gold > (Int(v1) ?? 0)
            case "CmdLevelLessThan":
                let lvl = (backend as? SkuaBotAPI)?.level ?? 100
                return lvl < (Int(v1) ?? 0)
            case "CmdEquipped":
                if let visual = backend as? SkuaBotAPI {
                    return visual.inventoryItems().contains { $0.equipped && $0.name.caseInsensitiveCompare(v1) == .orderedSame }
                }
                return false
            case "CmdNotEquipped":
                if let visual = backend as? SkuaBotAPI {
                    return !visual.inventoryItems().contains { $0.equipped && $0.name.caseInsensitiveCompare(v1) == .orderedSame }
                }
                return true
            case "CmdIntIs":
                return (intVars[v1.lowercased()] ?? 0) == (Int(v2) ?? 0)
            case "CmdIntIsNot":
                return (intVars[v1.lowercased()] ?? 0) != (Int(v2) ?? 0)
            case "CmdIntLessThan":
                return (intVars[v1.lowercased()] ?? 0) < (Int(v2) ?? 0)
            case "CmdIntGreaterThan":
                return (intVars[v1.lowercased()] ?? 0) > (Int(v2) ?? 0)
            case "CmdIsMember":
                return (backend as? SkuaBotAPI)?.isMember ?? false
            case "CmdItemPickupable":
                if let visual = backend as? SkuaBotAPI {
                    return visual.currentDrops().contains { $0.caseInsensitiveCompare(v1) == .orderedSame }
                }
                return false
            case "CmdItemNotPickupable":
                if let visual = backend as? SkuaBotAPI {
                    return !visual.currentDrops().contains { $0.caseInsensitiveCompare(v1) == .orderedSame }
                }
                return true
            case "CmdFactionRankLessThan":
                let rank = (backend as? SkuaBotAPI)?.factionRank(v1) ?? 0
                return rank < qty
            case "CmdFactionRankGreaterThan":
                let rank = (backend as? SkuaBotAPI)?.factionRank(v1) ?? 0
                return rank > qty
            case "CmdPlayerAuraEquals", "CmdPlayerAuraNotEquals":
                let wantName = v1.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
                let wantVal = Double(v2) ?? 1.0
                let auras = (backend as? SkuaBotAPI)?.rawAuras(forTarget: false) ?? []
                let matched = auras.contains { a in
                    let n = ((a["nam"] as? String) ?? (a["name"] as? String) ?? "").lowercased()
                    guard n == wantName else { return false }
                    if v2.isEmpty || v2 == "*" { return true }
                    let v = (a["val"] as? NSNumber)?.doubleValue ?? 1.0
                    return abs(v - wantVal) < 0.001
                }
                return cmd.rawType == "CmdPlayerAuraEquals" ? matched : !matched
            default:
                return false
            }
        }
    }
}
