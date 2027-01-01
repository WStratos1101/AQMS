import Foundation
import JavaScriptCore

struct AQMSScript: Identifiable, Hashable {
    let id: String
    let name: String
    let category: String
    let description: String
    let fileURL: URL
}

struct ScriptManifestEntry: Decodable {
    let id: String
    let name: String
    let category: String?
    let description: String?
    let file: String
}

struct ScriptManifest: Decodable {
    let version: String?
    let scripts: [ScriptManifestEntry]
}

final class ScriptEngine: ObservableObject {
    @Published var scripts: [AQMSScript] = []
    @Published var isRunning = false
    @Published var activeScriptName: String = ""
    @Published var targetMode: GbotTargetMode = .visual
    @Published var isUpdatingRepo = false
    @Published var repoStatus: String = ""
    @Published var repoBaseURL: String {
        didSet { UserDefaults.standard.set(repoBaseURL, forKey: "aqms.repoBaseURL") }
    }

    private unowned let bridge: PlayerBridge
    private let scriptsDir: URL
    private let bundledScriptsDir: URL?
    private let runner = BotRunController()

    private func isCancelled(_ runID: UUID) -> Bool { runner.isCancelled(runID) }
    private func callOnBackend<T>(_ backend: BotBackend, _ block: () -> T) -> T { runner.callOnBackend(backend, block) }
    private func cooperativeSleep(ms: Int, runID: UUID) { runner.sleepInterruptible(ms, runID: runID) }

    init(bridge: PlayerBridge) {
        self.bridge = bridge
        let fm = FileManager.default
        let appSupport = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
        self.scriptsDir = appSupport.appendingPathComponent("AQMS/scripts", isDirectory: true)
        self.bundledScriptsDir = Bundle.main.resourceURL?.appendingPathComponent("scripts-bundle", isDirectory: true)
        try? fm.createDirectory(at: scriptsDir, withIntermediateDirectories: true)

        self.repoBaseURL = UserDefaults.standard.string(forKey: "aqms.repoBaseURL")
            ?? "https://raw.githubusercontent.com/WStratos1101/AQMS/main/scripts-bundle"

        seedBuiltInScriptsIfNeeded()
        reloadScripts()
    }

    private func seedBuiltInScriptsIfNeeded() {
        let builtIns: [(String, String)] = [
            ("01_auto_farm_cell.js", """
            Log("Starting Auto-Farm in current cell...");
            Bot.Options.DisableFX(true);
            Bot.Options.InfiniteRange();
            while (!Bot.ShouldStop()) {
                if (!Bot.Player.IsLoggedIn()) {
                    Sleep(1000);
                    continue;
                }
                var mons = Bot.Combat.Monsters();
                if (mons.length > 0) {
                    Bot.Combat.Attack("*");
                    Bot.Combat.SkillRotation([1, 2, 3, 4]);
                }
                Sleep(350);
            }
            Log("Auto-Farm stopped.");
            """),
            ("02_quest_farm_template.js", """
            var MAP = "battleundera";
            var CELL = "r2";
            var PAD = "Left";
            var QUEST_ID = 2060;
            var MONSTER = "*";

            Log("Joining " + MAP + "...");
            Join(MAP, CELL, PAD);
            Sleep(1500);
            Bot.Options.DisableFX(true);
            Bot.Options.InfiniteRange();
            Bot.Quests.Load([QUEST_ID]);
            Sleep(600);

            while (!Bot.ShouldStop()) {
                EnsureAccept(QUEST_ID);
                Kill(MONSTER);
                if (Bot.Quests.CanComplete(QUEST_ID)) {
                    EnsureComplete(QUEST_ID);
                    Log("Completed quest " + QUEST_ID);
                }
                Sleep(300);
            }
            """),
            ("03_boss_taunt_loop.js", """
            Log("Boss Fight Loop active.");
            Bot.Options.DisableFX(true);
            Bot.Options.HidePlayers(true);
            Bot.Options.InfiniteRange();
            while (!Bot.ShouldStop()) {
                if (Bot.Player.Alive()) {
                    Bot.Combat.Attack("*");
                    Bot.Options.Magnetize();
                    Bot.Combat.SkillRotation([1, 2, 3, 4]);
                }
                Sleep(300);
            }
            """)
        ]

        let fm = FileManager.default
        for (filename, content) in builtIns {
            let url = scriptsDir.appendingPathComponent(filename)
            if !fm.fileExists(atPath: url.path) {
                try? content.write(to: url, atomically: true, encoding: .utf8)
            }
        }
    }

    static let hideArmyBots = true
    static let hideCoreBots = true

    private static func isHiddenScript(category: String, file: String, name: String) -> Bool {
        let cat = category.lowercased()
        let f = file.lowercased()
        let n = name.lowercased()
        if hideArmyBots && (cat == "army" || cat == "ultrasv3" || f.hasPrefix("army/") || f.hasPrefix("custom/ultrav4/") || f.hasPrefix("ultrasv3/") || n.contains("army")) {
            return true
        }
        if hideCoreBots && (cat == "core" || n.hasPrefix("core") || f.contains("/core")) {
            return true
        }
        if f.contains("tools/fordevelopers/") || f.contains("tools/butlerv4/downloaddll") || f.contains("custom/endgame/doallendgame") || f.hasPrefix("prototypes/") {
            return true
        }
        return false
    }

    func reloadScripts() {
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            guard let self else { return }
            let fm = FileManager.default
            var byId: [String: AQMSScript] = [:]

            if let bundleDir = self.bundledScriptsDir {
                let manifestURL = bundleDir.appendingPathComponent("manifest.json")
                if let data = try? Data(contentsOf: manifestURL),
                   let manifest = try? JSONDecoder().decode(ScriptManifest.self, from: data) {
                    for entry in manifest.scripts {
                        let cat = entry.category ?? (entry.file.split(separator: "/").first.map(String.init) ?? "Core")
                        if Self.isHiddenScript(category: cat, file: entry.file, name: entry.name) {
                            continue
                        }
                        let url = bundleDir.appendingPathComponent(entry.file)
                        byId[entry.id] = AQMSScript(
                            id: entry.id,
                            name: entry.name,
                            category: cat,
                            description: entry.description ?? "\(cat)/\(entry.name)",
                            fileURL: url
                        )
                    }
                }
            }

            let userManifestURL = self.scriptsDir.appendingPathComponent("manifest.json")
            if let data = try? Data(contentsOf: userManifestURL),
               let manifest = try? JSONDecoder().decode(ScriptManifest.self, from: data) {
                for entry in manifest.scripts {
                    let cat = entry.category ?? (entry.file.split(separator: "/").first.map(String.init) ?? "Custom")
                    if Self.isHiddenScript(category: cat, file: entry.file, name: entry.name) {
                        continue
                    }
                    let url = self.scriptsDir.appendingPathComponent(entry.file)
                    if fm.fileExists(atPath: url.path) {
                        byId[entry.id] = AQMSScript(
                            id: entry.id,
                            name: entry.name,
                            category: cat,
                            description: entry.description ?? "\(cat)/\(entry.name)",
                            fileURL: url
                        )
                    }
                }
            }

            let topFiles = (try? fm.contentsOfDirectory(at: self.scriptsDir, includingPropertiesForKeys: nil)) ?? []
            for url in topFiles where url.pathExtension.lowercased() == "js" {
                let id = url.lastPathComponent
                let firstLine = (try? String(contentsOf: url, encoding: .utf8))?
                    .split(separator: "\n", maxSplits: 1)
                    .first
                    .map { String($0).replacingOccurrences(of: "//", with: "").trimmingCharacters(in: .whitespaces) }
                    ?? url.deletingPathExtension().lastPathComponent
                byId[id] = AQMSScript(
                    id: id,
                    name: url.deletingPathExtension().lastPathComponent,
                    category: "Quick",
                    description: firstLine,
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
                self.scripts = sorted
                self.bridge.objectWillChange.send()
            }
        }
    }

    func resolveScriptURL(relativePath: String) -> URL? {
        let cleaned = relativePath.trimmingCharacters(in: CharacterSet(charactersIn: "/ "))
        let userURL = scriptsDir.appendingPathComponent(cleaned)
        if FileManager.default.fileExists(atPath: userURL.path) {
            return userURL
        }
        if let bundleURL = bundledScriptsDir?.appendingPathComponent(cleaned),
           FileManager.default.fileExists(atPath: bundleURL.path) {
            return bundleURL
        }
        return nil
    }

    func loadSource(for script: AQMSScript) -> String {
        (try? String(contentsOf: script.fileURL, encoding: .utf8)) ?? ""
    }

    func saveSource(_ source: String, filename: String) {
        let safeName = filename.hasSuffix(".js") ? filename : "\(filename).js"
        let url = scriptsDir.appendingPathComponent(safeName)
        try? FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
        try? source.write(to: url, atomically: true, encoding: .utf8)
        reloadScripts()
    }

    func updateScriptsFromRepo() {
        guard !isUpdatingRepo else { return }
        let base = repoBaseURL.trimmingCharacters(in: CharacterSet(charactersIn: "/ "))
        guard let manifestURL = URL(string: "\(base)/manifest.json") else {
            repoStatus = "Invalid URL"
            return
        }
        isUpdatingRepo = true
        repoStatus = "Fetching manifest.json..."

        URLSession.shared.dataTask(with: manifestURL) { [weak self] data, _, err in
            guard let self else { return }
            if let err {
                DispatchQueue.main.async {
                    self.isUpdatingRepo = false
                    self.repoStatus = "Error: \(err.localizedDescription)"
                }
                return
            }
            guard let data, let manifest = try? JSONDecoder().decode(ScriptManifest.self, from: data) else {
                DispatchQueue.main.async {
                    self.isUpdatingRepo = false
                    self.repoStatus = "Invalid manifest.json"
                }
                return
            }

            let manifestDest = self.scriptsDir.appendingPathComponent("manifest.json")
            try? data.write(to: manifestDest, options: .atomic)

            DispatchQueue.global(qos: .utility).async {
                let semaphore = DispatchSemaphore(value: 6)
                let group = DispatchGroup()
                let countLock = NSLock()
                var downloaded = 0

                for entry in manifest.scripts {
                    guard let fileURL = URL(string: "\(base)/\(entry.file)") else { continue }
                    semaphore.wait()
                    group.enter()
                    URLSession.shared.dataTask(with: fileURL) { fData, _, _ in
                        defer {
                            semaphore.signal()
                            group.leave()
                        }
                        if let fData, let text = String(data: fData, encoding: .utf8) {
                            let dest = self.scriptsDir.appendingPathComponent(entry.file)
                            try? FileManager.default.createDirectory(at: dest.deletingLastPathComponent(), withIntermediateDirectories: true)
                            try? text.write(to: dest, atomically: true, encoding: .utf8)
                            countLock.withLock { downloaded += 1 }
                        }
                    }.resume()
                }

                group.wait()
                let finalCount = countLock.withLock { downloaded }
                DispatchQueue.main.async {
                    self.isUpdatingRepo = false
                    self.repoStatus = "Updated \(finalCount)/\(manifest.scripts.count) scripts (v\(manifest.version ?? "1"))"
                    self.reloadScripts()
                }
            }
        }.resume()
    }

    func run(script: AQMSScript) {
        let code = loadSource(for: script)
        run(source: code, name: script.name)
    }

    func run(source: String, name: String) {
        if bridge.gbotManager.isRunning {
            bridge.gbotManager.stop()
        }
        let runID = runner.beginNewRun()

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
            _ = runner.clearRunIfMatching(runID)
            bridge.appendLog("[Script] No target account available")
            return
        }

        let setStartState = {
            self.isRunning = true
            self.activeScriptName = name
            self.bridge.objectWillChange.send()
            self.bridge.appendLog("[Script] Started: \(name) on \(backends.count) target(s)")
        }
        if Thread.isMainThread { setStartState() } else { DispatchQueue.main.async(execute: setStartState) }

        let group = DispatchGroup()
        for backend in backends {
            group.enter()
            let thread = Thread { [weak self] in
                defer { group.leave() }
                guard let self else { return }
                autoreleasepool {
                    if backend.isRawTcp && !self.runner.waitUntilReady(backend: backend, runID: runID, timeoutMs: 20_000) {
                        if !self.isCancelled(runID) {
                            self.bridge.appendLog("[Script] \(backend.backendLabel) did not finish connecting in 20s - skipped")
                        }
                        return
                    }
                    self.executeOnScriptThread(source: source, name: name, backend: backend, runID: runID)
                }
            }
            thread.name = "AQMS Script (\(backend.backendLabel))"
            thread.qualityOfService = .utility
            thread.start()
        }

        group.notify(queue: .main) { [weak self] in
            guard let self else { return }
            if self.runner.clearRunIfMatching(runID) {
                self.isRunning = false
                self.activeScriptName = ""
                self.bridge.scriptDropWhitelist.removeAll()
                self.bridge.appendLog("[Script] Finished: \(name)")
            }
        }
    }

    func stop() {
        let wasRunning = runner.cancelActiveRun()

        let resetUI = {
            guard !self.runner.hasActiveRun else { return }
            let hadUIState = self.isRunning || !self.activeScriptName.isEmpty
            self.isRunning = false
            self.activeScriptName = ""
            self.bridge.scriptDropWhitelist.removeAll()
            self.bridge.bot.cancelTarget()
            for slot in self.bridge.skadiManager.slots {
                slot.cancelTarget()
            }
            if wasRunning || hadUIState {
                self.bridge.appendLog("[Script] Stopped.")
            }
        }
        if Thread.isMainThread { resetUI() } else { DispatchQueue.main.async(execute: resetUI) }
    }

    private func throwStopIfCancelled(_ runID: UUID) -> Bool {
        if isCancelled(runID) {
            if let ctx = JSContext.current() {
                ctx.exception = JSValue(object: "__AQMS_STOP__", in: ctx)
            }
            return true
        }
        return false
    }

    private func executeOnScriptThread(source: String, name: String, backend: BotBackend, runID: UUID) {
        guard let ctx = JSContext() else { return }
        ctx.exceptionHandler = { [weak self] _, exception in
            let msg = exception?.toString() ?? "Unknown JS error"
            if msg.contains("__AQMS_STOP__") { return }
            DispatchQueue.main.async {
                self?.bridge.appendLog("[Script Error] \(msg)")
            }
        }

        bindAPI(to: ctx, backend: backend, runID: runID)

        var loadedIncludes = Set<String>()
        let includeFn: @convention(block) (String) -> Void = { [weak self, weak ctx] relPath in
            guard let self, let ctx else { return }
            if self.throwStopIfCancelled(runID) { return }
            let key = relPath.lowercased()
            if loadedIncludes.contains(key) { return }
            loadedIncludes.insert(key)
            guard let url = self.resolveScriptURL(relativePath: relPath),
                  let modSrc = try? String(contentsOf: url, encoding: .utf8) else {
                return
            }
            let prev = ctx.objectForKeyedSubscript("__AQMS_INCLUDED__")
            ctx.setObject(true, forKeyedSubscript: "__AQMS_INCLUDED__" as NSString)
            _ = ctx.evaluateScript(modSrc, withSourceURL: URL(string: "aqms://\(relPath)"))
            ctx.setObject(prev ?? false, forKeyedSubscript: "__AQMS_INCLUDED__" as NSString)
        }
        ctx.setObject(includeFn, forKeyedSubscript: "Include" as NSString)
        ctx.setObject(false, forKeyedSubscript: "__AQMS_INCLUDED__" as NSString)

        _ = ctx.evaluateScript(CoreBotsRuntime.source, withSourceURL: URL(string: "aqms://core_bots.js"))
        guard !isCancelled(runID) else { return }
        _ = ctx.evaluateScript(source, withSourceURL: URL(string: "aqms://\(name)"))
    }

    private func bindAPI(to ctx: JSContext, backend: BotBackend, runID: UUID) {
        let logFn: @convention(block) (String) -> Void = { [weak self] msg in
            guard let self, !self.throwStopIfCancelled(runID) else { return }
            DispatchQueue.main.async {
                self.bridge.appendLog("[JS/\(backend.backendLabel)] \(msg)")
            }
        }
        let sleepFn: @convention(block) (Int) -> Void = { [weak self] ms in
            guard let self else { return }
            self.cooperativeSleep(ms: ms, runID: runID)
            _ = self.throwStopIfCancelled(runID)
        }
        let shouldStopFn: @convention(block) () -> Bool = { [weak self] in
            self?.isCancelled(runID) ?? true
        }
        let stopSelfFn: @convention(block) () -> Void = { [weak self] in
            self?.stop()
            if let cur = JSContext.current() {
                cur.exception = JSValue(object: "__AQMS_STOP__", in: cur)
            }
        }

        let playerObj: [String: Any] = [
            "IsLoggedIn": { [weak self] () -> Bool in self?.callOnBackend(backend) { backend.isLoggedIn } ?? false } as @convention(block) () -> Bool,
            "Username": { [weak self] () -> String in self?.callOnBackend(backend) { backend.username } ?? "" } as @convention(block) () -> String,
            "HP": { [weak self] () -> Int in self?.callOnBackend(backend) { backend.health } ?? 0 } as @convention(block) () -> Int,
            "MaxHP": { [weak self] () -> Int in self?.callOnBackend(backend) { backend.maxHealth } ?? 0 } as @convention(block) () -> Int,
            "MP": { [weak self] () -> Int in self?.callOnBackend(backend) { backend.mana } ?? 0 } as @convention(block) () -> Int,
            "MaxMP": { [weak self] () -> Int in self?.callOnBackend(backend) { backend.maxMana } ?? 0 } as @convention(block) () -> Int,
            "Level": { [weak self] () -> Int in
                guard let self else { return 0 }
                if let visual = backend as? SkuaBotAPI { return self.callOnBackend(backend) { visual.level } }
                return 100
            } as @convention(block) () -> Int,
            "Gold": { [weak self] () -> Int in
                guard let self else { return 0 }
                if let visual = backend as? SkuaBotAPI { return self.callOnBackend(backend) { visual.gold } }
                return 0
            } as @convention(block) () -> Int,
            "IsMember": { [weak self] () -> Bool in
                guard let self else { return false }
                if let visual = backend as? SkuaBotAPI { return self.callOnBackend(backend) { visual.isMember } }
                return false
            } as @convention(block) () -> Bool,
            "Cell": { [weak self] () -> String in self?.callOnBackend(backend) { backend.cell } ?? "" } as @convention(block) () -> String,
            "Pad": { [weak self] () -> String in self?.callOnBackend(backend) { backend.pad } ?? "" } as @convention(block) () -> String,
            "Alive": { [weak self] () -> Bool in self?.callOnBackend(backend) { backend.alive } ?? false } as @convention(block) () -> Bool,
            "InCombat": { [weak self] () -> Bool in self?.callOnBackend(backend) { backend.inCombat } ?? false } as @convention(block) () -> Bool,
            "GetCurrentClass": { [weak self] () -> [String: Any] in
                guard let self, let visual = backend as? SkuaBotAPI else {
                    return ["Name": "Generic", "Rank": 10, "ID": 0]
                }
                return self.callOnBackend(backend) {
                    ["Name": visual.currentClass, "Rank": visual.classRank, "ID": 0]
                }
            } as @convention(block) () -> [String: Any],
            "GetTarget": { [weak self] () -> [String: Any]? in
                guard let self, let visual = backend as? SkuaBotAPI else { return nil }
                return self.callOnBackend(backend) {
                    guard let m = visual.targetMonster() else { return nil }
                    return ["Name": m.name, "MapID": m.mapID, "ID": m.monID, "HP": m.hp, "MaxHP": m.maxHP, "Alive": m.alive, "Cell": m.cell]
                }
            } as @convention(block) () -> [String: Any]?,
            "WalkTo": { [weak self] (x: Int, y: Int) in self?.callOnBackend(backend) { backend.walkTo(x: x, y: y, speed: 8) } } as @convention(block) (Int, Int) -> Void,
            "Rest": { [weak self] in self?.callOnBackend(backend) { backend.rest() } } as @convention(block) () -> Void
        ]

        var lastPacketActionTime: TimeInterval = 0
        let enforceActionGap: (Double) -> Void = { [weak self] minSec in
            guard let self else { return }
            let now = Date().timeIntervalSinceReferenceDate
            let diff = now - lastPacketActionTime
            if lastPacketActionTime > 0 && diff < minSec {
                self.cooperativeSleep(ms: Int((minSec - diff) * 1000.0) + 40, runID: runID)
            }
            lastPacketActionTime = Date().timeIntervalSinceReferenceDate
        }

        let joinFn: @convention(block) (String, JSValue, JSValue) -> Void = { [weak self] map, cellVal, padVal in
            guard let self, !self.throwStopIfCancelled(runID) else { return }
            let cell = cellVal.isString ? (cellVal.toString() ?? "Enter") : "Enter"
            let pad = padVal.isString ? (padVal.toString() ?? "Spawn") : "Spawn"
            enforceActionGap(1.4)
            guard !self.throwStopIfCancelled(runID) else { return }
            self.callOnBackend(backend) { backend.join(map, cell: cell, pad: pad) }

            lastPacketActionTime = Date().timeIntervalSinceReferenceDate + 0.65
        }
        let jumpFn: @convention(block) (String, JSValue) -> Void = { [weak self] cell, padVal in
            guard let self, !self.throwStopIfCancelled(runID) else { return }
            let pad = padVal.isString ? (padVal.toString() ?? "Left") : "Left"
            self.callOnBackend(backend) { backend.jump(cell: cell, pad: pad) }
        }
        let mapObj: [String: Any] = [
            "Name": { [weak self] () -> String in self?.callOnBackend(backend) { backend.mapName } ?? "" } as @convention(block) () -> String,
            "GetFullName": { [weak self] () -> String in
                guard let self else { return "" }
                if let visual = backend as? SkuaBotAPI { return self.callOnBackend(backend) { visual.mapFullName } }
                return self.callOnBackend(backend) { backend.mapName }
            } as @convention(block) () -> String,
            "GetRoomID": { [weak self] () -> Int in
                guard let self else { return 1 }
                if let visual = backend as? SkuaBotAPI { return self.callOnBackend(backend) { visual.roomId } }
                return 1
            } as @convention(block) () -> Int,
            "Join": joinFn,
            "Jump": jumpFn,
            "GetMapItem": { [weak self] (id: Int) in
                guard let self, !self.throwStopIfCancelled(runID) else { return }
                enforceActionGap(0.75)
                guard !self.throwStopIfCancelled(runID) else { return }
                self.callOnBackend(backend) { backend.getMapItem(id) }
            } as @convention(block) (Int) -> Void,
            "Reload": { [weak self] in
                guard let self, !self.throwStopIfCancelled(runID) else { return }
                let m = self.callOnBackend(backend) { backend.mapName }
                if !m.isEmpty {
                    enforceActionGap(1.4)
                    self.callOnBackend(backend) { backend.join(m, cell: "Enter", pad: "Spawn") }
                }
            } as @convention(block) () -> Void
        ]

        let killFn: @convention(block) (String) -> Void = { [weak self] name in
            guard let self, !self.throwStopIfCancelled(runID) else { return }
            let target = name.isEmpty ? "*" : name
            var attempts = 0
            while !self.isCancelled(runID) && attempts < 120 {
                let state: (alivePlayer: Bool, aliveTarget: Bool) = self.callOnBackend(backend) {
                    guard backend.alive else { return (false, true) }
                    let mons = backend.availableMonsters().filter { $0.alive }
                    let found = (target == "*")
                        ? !mons.isEmpty
                        : mons.contains { $0.name.localizedCaseInsensitiveContains(target) }
                    if found {
                        _ = backend.attack(name: target)
                        let rotation = backend.isRawTcp ? [1, 2, 3, 4] : self.bridge.activeSkillIndices()
                        backend.useSkillRotation(rotation)
                    }
                    return (true, found)
                }
                if !state.alivePlayer {
                    self.cooperativeSleep(ms: 1200, runID: runID)
                    attempts += 1
                    continue
                }
                if !state.aliveTarget { break }
                self.cooperativeSleep(ms: 350, runID: runID)
                attempts += 1
            }
            _ = self.throwStopIfCancelled(runID)
        }
        let huntFn: @convention(block) (String) -> Void = { [weak self] name in
            guard let self, !self.throwStopIfCancelled(runID) else { return }
            let targetCell: String? = self.callOnBackend(backend) {
                let inCell = backend.availableMonsters().contains {
                    $0.alive && (name == "*" || $0.name.localizedCaseInsensitiveContains(name))
                }
                if inCell { return nil }
                return backend.allMapMonsters().first {
                    $0.alive && (name == "*" || $0.name.localizedCaseInsensitiveContains(name))
                }?.cell
            }
            if let cell = targetCell, !cell.isEmpty {
                self.callOnBackend(backend) { backend.jump(cell: cell, pad: "Left") }
                self.cooperativeSleep(ms: 500, runID: runID)
            }
            if !self.throwStopIfCancelled(runID) {
                killFn(name)
            }
        }
        let skillRotationFn: @convention(block) (JSValue) -> Void = { [weak self] arrVal in
            let indices = (arrVal.toArray() as? [NSNumber])?.map { $0.intValue } ?? [1, 2, 3, 4]
            self?.callOnBackend(backend) { backend.useSkillRotation(indices) }
        }
        let combatObj: [String: Any] = [
            "Monsters": { [weak self] () -> [[String: Any]] in
                self?.callOnBackend(backend) {
                    backend.availableMonsters().map {
                        [
                            "name": $0.name, "Name": $0.name,
                            "hp": $0.hp, "HP": $0.hp,
                            "maxHP": $0.maxHP, "MaxHP": $0.maxHP,
                            "id": $0.mapID, "MapID": $0.mapID, "ID": $0.monID,
                            "alive": $0.alive, "Alive": $0.alive,
                            "cell": $0.cell, "Cell": $0.cell
                        ]
                    }
                } ?? []
            } as @convention(block) () -> [[String: Any]],
            "AllMonsters": { [weak self] () -> [[String: Any]] in
                self?.callOnBackend(backend) {
                    backend.allMapMonsters().map {
                        [
                            "name": $0.name, "Name": $0.name,
                            "hp": $0.hp, "HP": $0.hp,
                            "maxHP": $0.maxHP, "MaxHP": $0.maxHP,
                            "id": $0.mapID, "MapID": $0.mapID, "ID": $0.monID,
                            "alive": $0.alive, "Alive": $0.alive,
                            "cell": $0.cell, "Cell": $0.cell
                        ]
                    }
                } ?? []
            } as @convention(block) () -> [[String: Any]],
            "Attack": { [weak self] (name: String) -> Bool in self?.callOnBackend(backend) { backend.attack(name: name) } ?? false } as @convention(block) (String) -> Bool,
            "AttackID": { [weak self] (id: Int) -> Bool in self?.callOnBackend(backend) { backend.attack(id: id) } ?? false } as @convention(block) (Int) -> Bool,
            "CancelTarget": { [weak self] in self?.callOnBackend(backend) { backend.cancelTarget() } } as @convention(block) () -> Void,
            "CancelAutoAttack": { [weak self] in self?.callOnBackend(backend) { backend.cancelTarget() } } as @convention(block) () -> Void,
            "CanUseSkill": { [weak self] (idx: Int) -> Bool in self?.callOnBackend(backend) { backend.canUseSkill(index: idx) } ?? false } as @convention(block) (Int) -> Bool,
            "UseSkill": { [weak self] (idx: Int) -> Bool in self?.callOnBackend(backend) { backend.useSkill(index: idx) } ?? false } as @convention(block) (Int) -> Bool,
            "SkillRotation": skillRotationFn,
            "Kill": killFn,
            "Hunt": huntFn
        ]

        let ensureAcceptFn: @convention(block) (Int) -> Bool = { [weak self] id in
            guard let self, id > 0, !self.throwStopIfCancelled(runID) else { return false }
            if self.callOnBackend(backend, { backend.isQuestInProgress(id) }) {
                return true
            }
            if let visual = backend as? SkuaBotAPI {
                let loaded = self.callOnBackend(backend) { visual.isQuestLoaded(id) }
                if !loaded {
                    enforceActionGap(0.75)
                    guard !self.throwStopIfCancelled(runID) else { return false }
                    self.callOnBackend(backend) { visual.loadQuests([id]) }
                    self.cooperativeSleep(ms: 850, runID: runID)
                }
            }
            for attempt in 0..<5 {
                guard !self.isCancelled(runID) else { break }
                if self.callOnBackend(backend, { backend.isQuestInProgress(id) }) {
                    return true
                }
                enforceActionGap(0.85)
                guard !self.isCancelled(runID) else { break }
                self.callOnBackend(backend) {
                    if let visual = backend as? SkuaBotAPI {
                        if attempt == 0 && visual.isQuestLoaded(id) {
                            visual.acceptQuest(id)
                        } else {
                            visual.acceptQuestPacket(id)
                        }
                    } else {
                        backend.acceptQuest(id)
                    }
                }
                var waited = 0
                while !self.isCancelled(runID) && waited < 900 {
                    self.cooperativeSleep(ms: 180, runID: runID)
                    waited += 180
                    if self.callOnBackend(backend, { backend.isQuestInProgress(id) }) {
                        return true
                    }
                }
            }
            _ = self.throwStopIfCancelled(runID)
            let finalOk = self.callOnBackend(backend) { backend.isQuestInProgress(id) }
            if !finalOk && !self.isCancelled(runID) {
                self.bridge.appendLog("[Quest] Failed to accept #\(id)")
            }
            return finalOk
        }
        let ensureCompleteFn: @convention(block) (Int, JSValue) -> Void = { [weak self] id, itemVal in
            guard let self, id > 0, !self.throwStopIfCancelled(runID) else { return }
            let itemId = itemVal.isNumber ? Int(itemVal.toInt32()) : -1
            for attempt in 0..<4 {
                guard !self.isCancelled(runID) else { break }
                enforceActionGap(0.85)
                guard !self.isCancelled(runID) else { break }
                self.callOnBackend(backend) {
                    if let visual = backend as? SkuaBotAPI {
                        if attempt == 0 && visual.isQuestLoaded(id) {
                            visual.completeQuest(id, itemId: itemId, special: false)
                        } else {
                            visual.completeQuestPacket(id, itemId: itemId, special: false, turnIns: 1)
                        }
                    } else {
                        backend.completeQuest(id, itemId: itemId, special: false)
                    }
                }
                var waited = 0
                while !self.isCancelled(runID) && waited < 900 {
                    self.cooperativeSleep(ms: 180, runID: runID)
                    waited += 180
                    if !self.callOnBackend(backend, { backend.isQuestInProgress(id) }) {
                        self.bridge.appendLog("[Quest] Turned in #\(id)")
                        return
                    }
                }
            }
            _ = self.throwStopIfCancelled(runID)
        }
        let questsObj: [String: Any] = [
            "Load": { [weak self] (arrVal: JSValue) in
                guard let self, !self.throwStopIfCancelled(runID) else { return }
                let ids = (arrVal.toArray() as? [NSNumber])?.map { $0.intValue } ?? []
                guard !ids.isEmpty else { return }
                enforceActionGap(0.75)
                guard !self.throwStopIfCancelled(runID) else { return }
                self.callOnBackend(backend) { backend.loadQuests(ids) }
            } as @convention(block) (JSValue) -> Void,
            "Accept": { [weak self] (id: Int) in
                guard let self, !self.throwStopIfCancelled(runID) else { return }
                enforceActionGap(0.8)
                guard !self.throwStopIfCancelled(runID) else { return }
                self.callOnBackend(backend) { backend.ensureAccept(id) }
            } as @convention(block) (Int) -> Void,
            "Complete": ensureCompleteFn,
            "IsInProgress": { [weak self] (id: Int) -> Bool in self?.callOnBackend(backend) { backend.isQuestInProgress(id) } ?? false } as @convention(block) (Int) -> Bool,
            "CanComplete": { [weak self] (id: Int) -> Bool in self?.callOnBackend(backend) { backend.canCompleteQuest(id) } ?? false } as @convention(block) (Int) -> Bool,
            "EnsureAccept": ensureAcceptFn,
            "EnsureComplete": ensureCompleteFn,
            "IsDailyComplete": { [weak self] (id: Int) -> Bool in
                guard let self, let visual = backend as? SkuaBotAPI else { return false }
                return self.callOnBackend(backend) { visual.isDailyComplete(id) }
            } as @convention(block) (Int) -> Bool,
            "HasBeenCompleted": { [weak self] (id: Int) -> Bool in
                guard let self, let visual = backend as? SkuaBotAPI else { return false }
                return self.callOnBackend(backend) { visual.hasBeenCompleted(id) }
            } as @convention(block) (Int) -> Bool,
            "IsUnlocked": { [weak self] (id: Int) -> Bool in
                guard let self, let visual = backend as? SkuaBotAPI else { return true }
                return self.callOnBackend(backend) { visual.isQuestUnlocked(id) }
            } as @convention(block) (Int) -> Bool,
            "Get": { [weak self] (id: Int) -> [String: Any]? in
                guard let self, let visual = backend as? SkuaBotAPI else { return nil }
                return self.callOnBackend(backend) { visual.getQuestData(id) }
            } as @convention(block) (Int) -> [String: Any]?,
            "HasAchievement": { [weak self] (id: Int, fieldVal: JSValue) -> Bool in
                guard let self, let visual = backend as? SkuaBotAPI else { return false }
                let field = fieldVal.isString ? (fieldVal.toString() ?? "ia0") : "ia0"
                return self.callOnBackend(backend) { visual.hasAchievement(id: id, field: field) }
            } as @convention(block) (Int, JSValue) -> Bool,
            "Abandon": { [weak self] (id: Int) in
                guard let self, let visual = backend as? SkuaBotAPI else { return }
                self.callOnBackend(backend) { visual.abandonQuest(id) }
            } as @convention(block) (Int) -> Void
        ]

        let invObj: [String: Any] = [
            "Contains": { [weak self] (name: String, qtyVal: JSValue) -> Bool in
                guard let self, !self.throwStopIfCancelled(runID) else { return false }
                let qty = qtyVal.isNumber ? Int(qtyVal.toInt32()) : 1
                return self.callOnBackend(backend) { backend.inventoryContains(name, quantity: qty) }
            } as @convention(block) (String, JSValue) -> Bool,
            "GetQuantity": { [weak self] (name: String) -> Int in
                guard let self, !self.throwStopIfCancelled(runID) else { return 0 }
                return self.callOnBackend(backend) { backend.inventoryQuantity(name) }
            } as @convention(block) (String) -> Int,
            "TempQuantity": { [weak self] (name: String) -> Int in
                guard let self, !self.throwStopIfCancelled(runID) else { return 0 }
                return self.callOnBackend(backend) { backend.tempInventoryQuantity(name) }
            } as @convention(block) (String) -> Int,
            "GetTempItems": { [weak self] () -> [[String: Any]] in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) { visual.tempInventoryItems() }
            } as @convention(block) () -> [[String: Any]],
            "Equip": { [weak self] (name: String) in
                guard let self, !self.throwStopIfCancelled(runID) else { return }
                self.callOnBackend(backend) { backend.equipItem(name) }
            } as @convention(block) (String) -> Void,
            "GetItems": { [weak self] () -> [[String: Any]] in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) {
                    visual.inventoryItems().map {
                        ["ID": $0.id, "CharItemID": $0.charItemId, "Name": $0.name, "Quantity": $0.quantity, "MaxStack": 99999, "Equipped": $0.equipped, "Category": SkuaBotAPI.itemCategoryCode($0.slot)]
                    }
                }
            } as @convention(block) () -> [[String: Any]]
        ]
        let shopObj: [String: Any] = [
            "Load": { [weak self] (id: Int) in
                guard let self, !self.throwStopIfCancelled(runID) else { return }
                enforceActionGap(0.75)
                self.callOnBackend(backend) { backend.loadShop(id) }
            } as @convention(block) (Int) -> Void,
            "Buy": { [weak self] (nameOrId: JSValue, qtyVal: JSValue) in
                guard let self, !self.throwStopIfCancelled(runID) else { return }
                enforceActionGap(0.75)
                let qty = qtyVal.isNumber ? max(1, Int(qtyVal.toInt32())) : 1
                if nameOrId.isNumber, let visual = backend as? SkuaBotAPI {
                    let id = Int(nameOrId.toInt32())
                    self.callOnBackend(backend) { visual.buyItem(id: id, quantity: qty) }
                } else {
                    let name = nameOrId.toString() ?? ""
                    self.callOnBackend(backend) { backend.buyItem(name: name, quantity: qty) }
                }
            } as @convention(block) (JSValue, JSValue) -> Void,
            "Sell": { [weak self] (idOrName: JSValue) in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return }
                enforceActionGap(0.75)
                let val: Any = idOrName.isNumber ? Int(idOrName.toInt32()) : (idOrName.toString() ?? "")
                self.callOnBackend(backend) { visual.sellItem(val) }
            } as @convention(block) (JSValue) -> Void,
            "GetItems": { [weak self] () -> [[String: Any]] in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) { visual.shopItems() }
            } as @convention(block) () -> [[String: Any]],
            "GetID": { [weak self] () -> Int in
                guard let self, let visual = backend as? SkuaBotAPI else { return 0 }
                return self.callOnBackend(backend) { visual.shopId }
            } as @convention(block) () -> Int,
            "GetName": { [weak self] () -> String in
                guard let self, let visual = backend as? SkuaBotAPI else { return "" }
                return self.callOnBackend(backend) { visual.shopName }
            } as @convention(block) () -> String,
            "GetIsLoaded": { [weak self] () -> Bool in
                guard let self, let visual = backend as? SkuaBotAPI else { return false }
                return self.callOnBackend(backend) { visual.isShopLoaded }
            } as @convention(block) () -> Bool
        ]
        let bankObj: [String: Any] = [
            "Open": { [weak self] in
                guard let self, let visual = backend as? SkuaBotAPI else { return }
                self.callOnBackend(backend) { visual.loadBank() }
            } as @convention(block) () -> Void,
            "GetLoaded": { [weak self] () -> Bool in
                guard let self, let visual = backend as? SkuaBotAPI else { return false }
                return self.callOnBackend(backend) { visual.isBankLoaded }
            } as @convention(block) () -> Bool,
            "GetItems": { [weak self] () -> [[String: Any]] in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) {
                    visual.bankItems().map {
                        ["ID": $0.id, "CharItemID": $0.charItemId, "Name": $0.name, "Quantity": $0.quantity, "MaxStack": 99999, "Equipped": false, "Category": SkuaBotAPI.itemCategoryCode($0.slot)]
                    }
                }
            } as @convention(block) () -> [[String: Any]],
            "Contains": { [weak self] (name: String, qtyVal: JSValue) -> Bool in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return false }
                let qty = qtyVal.isNumber ? Int(qtyVal.toInt32()) : 1
                return self.callOnBackend(backend) { visual.bankContains(name, quantity: qty) }
            } as @convention(block) (String, JSValue) -> Bool,
            "ToInventory": { [weak self] (name: String) in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return }
                self.callOnBackend(backend) { visual.bankToInventory(name) }
            } as @convention(block) (String) -> Void,
            "FromInventory": { [weak self] (name: String) in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return }
                self.callOnBackend(backend) { visual.inventoryToBank(name) }
            } as @convention(block) (String) -> Void
        ]
        let houseObj: [String: Any] = [
            "GetItems": { [weak self] () -> [[String: Any]] in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) {
                    visual.houseItems().map {
                        ["ID": $0.id, "CharItemID": $0.charItemId, "Name": $0.name, "Quantity": $0.quantity, "Equipped": $0.equipped]
                    }
                }
            } as @convention(block) () -> [[String: Any]],
            "Contains": { [weak self] (name: String, qtyVal: JSValue) -> Bool in
                guard let self, !self.throwStopIfCancelled(runID), let visual = backend as? SkuaBotAPI else { return false }
                let qty = qtyVal.isNumber ? Int(qtyVal.toInt32()) : 1
                return self.callOnBackend(backend) { visual.houseContains(name, quantity: qty) }
            } as @convention(block) (String, JSValue) -> Bool
        ]
        let repObj: [String: Any] = [
            "GetRank": { [weak self] (name: String) -> Int in
                guard let self, let visual = backend as? SkuaBotAPI else { return 0 }
                return self.callOnBackend(backend) { visual.factionRank(name) }
            } as @convention(block) (String) -> Int,
            "HasRank": { [weak self] (name: String, rank: Int) -> Bool in
                guard let self, let visual = backend as? SkuaBotAPI else { return false }
                return self.callOnBackend(backend) { visual.factionRank(name) >= rank }
            } as @convention(block) (String, Int) -> Bool,
            "GetFactions": { [weak self] () -> [[String: Any]] in
                guard let self, let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) { visual.factions() }
            } as @convention(block) () -> [[String: Any]]
        ]
        let aurasObj: [String: Any] = [
            "GetSelfAuras": { [weak self] () -> [[String: Any]] in
                guard let self, let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) { visual.rawAuras(forTarget: false) }
            } as @convention(block) () -> [[String: Any]],
            "GetTargetAuras": { [weak self] () -> [[String: Any]] in
                guard let self, let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) { visual.rawAuras(forTarget: true) }
            } as @convention(block) () -> [[String: Any]]
        ]
        let flashObj: [String: Any] = [
            "GetGameObject": { [weak self] (path: String) -> Any? in
                guard let self, let visual = backend as? SkuaBotAPI else { return nil }
                return self.callOnBackend(backend) { visual.getObject(path) }
            } as @convention(block) (String) -> Any?,
            "SetGameObject": { [weak self] (path: String, val: JSValue) in
                guard let self, let visual = backend as? SkuaBotAPI, let obj = val.toObject() else { return }
                self.callOnBackend(backend) { visual.setObject(path, obj) }
            } as @convention(block) (String, JSValue) -> Void,
            "Call": { [weak self] (name: String, argsVal: JSValue) -> String in
                guard let self, let visual = backend as? SkuaBotAPI else { return "null" }
                let arr = (argsVal.toArray()) ?? []
                return self.callOnBackend(backend) { visual.call(name, arr) }
            } as @convention(block) (String, JSValue) -> String,
            "CallGameFunction": { [weak self] (path: String, argsVal: JSValue) -> String in
                guard let self, let visual = backend as? SkuaBotAPI else { return "null" }
                let arr = (argsVal.toArray()) ?? []
                return self.callOnBackend(backend) { visual.callGameFunction(path, arr) }
            } as @convention(block) (String, JSValue) -> String
        ]
        let dropsObj: [String: Any] = [
            "Pickup": { [weak self] (name: String) in self?.callOnBackend(backend) { backend.pickupDrop(name) } } as @convention(block) (String) -> Void,
            "RejectExcept": { [weak self] (arrVal: JSValue) in
                guard let self else { return }
                let names = (arrVal.toArray() as? [String]) ?? []
                self.callOnBackend(backend) {
                    if !backend.isRawTcp {
                        self.bridge.scriptDropWhitelist = Set(names.map { $0.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() })
                    }
                    backend.rejectDropsExcept(names)
                }
            } as @convention(block) (JSValue) -> Void,
            "GetCurrentDrops": { [weak self] () -> [String] in
                guard let self, let visual = backend as? SkuaBotAPI else { return [] }
                return self.callOnBackend(backend) { visual.currentDrops() }
            } as @convention(block) () -> [String]
        ]
        let optionsObj: [String: Any] = [
            "DisableFX": { [weak self] (b: Bool) in
                guard !backend.isRawTcp else { return }
                DispatchQueue.main.async { self?.bridge.setNoFX(b) }
            } as @convention(block) (Bool) -> Void,
            "LagKiller": { [weak self] (b: Bool) in
                guard !backend.isRawTcp else { return }
                DispatchQueue.main.async { self?.bridge.setLagKiller(b) }
            } as @convention(block) (Bool) -> Void,
            "HidePlayers": { [weak self] (b: Bool) in
                guard !backend.isRawTcp else { return }
                DispatchQueue.main.async { self?.bridge.setHidePlayers(b) }
            } as @convention(block) (Bool) -> Void,
            "SkipCutscenes": { [weak self] (val: JSValue) in
                guard !backend.isRawTcp else { return }
                let on = val.isBoolean ? val.toBool() : true
                DispatchQueue.main.async { self?.bridge.setSkipCutscenes(on) }
            } as @convention(block) (JSValue) -> Void,
            "InfiniteRange": { [weak self] (val: JSValue) in
                guard !backend.isRawTcp else { return }
                let on = val.isBoolean ? val.toBool() : true
                DispatchQueue.main.async { self?.bridge.setInfiniteRange(on) }
            } as @convention(block) (JSValue) -> Void,
            "Magnetize": { [weak self] in
                guard !backend.isRawTcp else { return }
                DispatchQueue.main.async { self?.bridge.bot.applyMagnetize() }
            } as @convention(block) () -> Void,
            "Headless": { [weak self] (b: Bool) in DispatchQueue.main.async { self?.bridge.setHeadless(b) } } as @convention(block) (Bool) -> Void
        ]

        let botRoot: [String: Any] = [
            "Log": logFn,
            "Sleep": sleepFn,
            "ShouldStop": shouldStopFn,
            "Stop": stopSelfFn,
            "StopSync": stopSelfFn,
            "SendPacket": { [weak self] (pkt: String) in
                guard let self, !self.throwStopIfCancelled(runID) else { return }
                self.callOnBackend(backend) { backend.sendPacket(pkt) }
            } as @convention(block) (String) -> Void,
            "Player": playerObj,
            "Map": mapObj,
            "Combat": combatObj,
            "Quests": questsObj,
            "Inventory": invObj,
            "Shop": shopObj,
            "Bank": bankObj,
            "House": houseObj,
            "Reputation": repObj,
            "AurasNative": aurasObj,
            "Flash": flashObj,
            "Drops": dropsObj,
            "Options": optionsObj
        ]

        ctx.setObject(botRoot, forKeyedSubscript: "Bot" as NSString)
        ctx.setObject(logFn, forKeyedSubscript: "Log" as NSString)
        ctx.setObject(sleepFn, forKeyedSubscript: "Sleep" as NSString)
        ctx.setObject(joinFn, forKeyedSubscript: "Join" as NSString)
        ctx.setObject(jumpFn, forKeyedSubscript: "Jump" as NSString)
        ctx.setObject(killFn, forKeyedSubscript: "Kill" as NSString)
        ctx.setObject(huntFn, forKeyedSubscript: "Hunt" as NSString)
        ctx.setObject(ensureAcceptFn, forKeyedSubscript: "EnsureAccept" as NSString)
        ctx.setObject(ensureCompleteFn, forKeyedSubscript: "EnsureComplete" as NSString)
        ctx.setObject(skillRotationFn, forKeyedSubscript: "SkillRotation" as NSString)
    }
}
