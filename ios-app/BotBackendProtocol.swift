import Foundation

protocol BotBackend: AnyObject {
    var backendLabel: String { get }
    var isRawTcp: Bool { get }

    var isLoggedIn: Bool { get }
    var username: String { get }
    var health: Int { get }
    var maxHealth: Int { get }
    var mana: Int { get }
    var maxMana: Int { get }
    var mapName: String { get }
    var cell: String { get }
    var pad: String { get }
    var alive: Bool { get }
    var inCombat: Bool { get }

    func join(_ map: String, cell: String, pad: String)
    func jump(cell: String, pad: String)
    func walkTo(x: Int, y: Int, speed: Int)
    func gotoPlayer(_ name: String)

    func availableMonsters() -> [SkuaMonster]
    func allMapMonsters() -> [SkuaMonster]
    @discardableResult func attack(name: String) -> Bool
    @discardableResult func attack(id: Int) -> Bool
    func cancelTarget()
    func canUseSkill(index: Int) -> Bool
    @discardableResult func useSkill(index: Int) -> Bool
    func useSkillRotation(_ indices: [Int])
    func rest()

    func loadQuests(_ ids: [Int])
    func acceptQuest(_ id: Int)
    func completeQuest(_ id: Int, itemId: Int, special: Bool)
    func isQuestInProgress(_ id: Int) -> Bool
    func canCompleteQuest(_ id: Int) -> Bool
    func ensureAccept(_ id: Int)
    func ensureComplete(_ id: Int, itemId: Int)

    func inventoryQuantity(_ name: String) -> Int
    func inventoryContains(_ name: String, quantity: Int) -> Bool
    func tempInventoryQuantity(_ name: String) -> Int
    func equipItem(_ name: String)
    func getMapItem(_ itemId: Int)
    func loadShop(_ shopId: Int)
    func buyItem(name: String, quantity: Int)
    func pickupDrop(_ name: String)
    func rejectDropsExcept(_ names: [String])
    func sendPacket(_ packet: String)
    func logout()
}

extension SkuaBotAPI: BotBackend {
    var backendLabel: String { "Visual" }
    var isRawTcp: Bool { false }

    func gotoPlayer(_ name: String) {
        _ = callGameFunction("world.goto", [name])
    }

    func tempInventoryQuantity(_ name: String) -> Int {
        guard let arr = getObject("world.myAvatar.tempitems") as? [[String: Any]] else { return 0 }
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        let numId = Int(trimmed)
        let lower = trimmed.lowercased()
        return arr.reduce(0) { acc, d in
            let itemId = (d["ItemID"] as? NSNumber)?.intValue ?? Int("\(d["ItemID"] ?? 0)") ?? 0
            let sName = (d["sName"] as? String) ?? ""
            let matched = (numId != nil && numId! > 0 && itemId == numId!) || sName.lowercased() == lower
            guard matched else { return acc }
            let qty = (d["iQty"] as? NSNumber)?.intValue ?? Int("\(d["iQty"] ?? 1)") ?? 1
            return acc + qty
        }
    }

    func getMapItem(_ itemId: Int) {
        _ = callGameFunction("world.getMapItem", [itemId])
    }

    func loadShop(_ shopId: Int) {
        _ = callGameFunction("world.sendLoadShopRequest", [shopId])
    }

    func pickupDrop(_ name: String) {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        if let itemId = activeDropId(matching: trimmed) {
            sendDropPickup(itemId: itemId)
            return
        }
        if let directId = Int(trimmed), directId > 0 {
            sendDropPickup(itemId: directId)
        }
    }

    func sendPacket(_ packet: String) {
        let trimmed = packet.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        _ = callGameFunction("sfc.sendString", [trimmed])
    }

    func sendClientPacket(_ packet: String) {
        let trimmed = packet.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        let kind: String
        if trimmed.hasPrefix("{") { kind = "json" }
        else if trimmed.hasPrefix("<") { kind = "xml" }
        else { kind = "str" }
        _ = call("sendClientPacket", [trimmed, kind])
    }
}

final class BotRunController {
    private let lock = NSLock()
    private var activeRunID: UUID?

    func beginNewRun() -> UUID {
        let id = UUID()
        lock.withLock { activeRunID = id }
        return id
    }

    func isCancelled(_ runID: UUID) -> Bool {
        lock.withLock { activeRunID != runID }
    }

    var hasActiveRun: Bool {
        lock.withLock { activeRunID != nil }
    }

    @discardableResult
    func cancelActiveRun() -> Bool {
        lock.withLock {
            let wasRunning = (activeRunID != nil)
            activeRunID = nil
            return wasRunning
        }
    }

    func clearRunIfMatching(_ runID: UUID) -> Bool {
        lock.withLock {
            if activeRunID == runID {
                activeRunID = nil
                return true
            }
            return false
        }
    }

    func callOnBackend<T>(_ backend: BotBackend, _ block: () -> T) -> T {
        if backend.isRawTcp || Thread.isMainThread {
            return block()
        }
        return DispatchQueue.main.sync(execute: block)
    }

    func sleepInterruptible(_ ms: Int, runID: UUID) {
        var rem = max(0, ms)
        while rem > 0 && !isCancelled(runID) {
            let step = min(50, rem)
            Thread.sleep(forTimeInterval: Double(step) / 1000.0)
            rem -= step
        }
    }

    @discardableResult
    func waitUntilReady(backend: BotBackend, runID: UUID, timeoutMs: Int = 20_000) -> Bool {
        var waited = 0
        while !isCancelled(runID) && waited < timeoutMs {
            let ready = callOnBackend(backend) { backend.isLoggedIn && !backend.mapName.isEmpty }
            if ready { return true }
            sleepInterruptible(300, runID: runID)
            waited += 300
        }
        return callOnBackend(backend) { backend.isLoggedIn && !backend.mapName.isEmpty }
    }

    static func normalizeMapName(_ map: String) -> String {
        let trimmed = map.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if let dash = trimmed.lastIndex(of: "-") {
            let suffix = trimmed[trimmed.index(after: dash)...]
            if !suffix.isEmpty && (suffix.allSatisfy(\.isNumber) || suffix.hasPrefix("1e")) {
                return String(trimmed[..<dash])
            }
        }
        return trimmed
    }

    func resolveTargetBackends(mode: GbotTargetMode, bridge: PlayerBridge) -> [BotBackend] {
        if mode == .visual {
            return [bridge.bot]
        }
        bridge.skadiManager.stopAll()
        bridge.skadiManager.mode = .gbot
        bridge.skadiManager.connectAll()
        return bridge.skadiManager.slots
    }

    func joinMapAndWait(
        _ map: String,
        cell: String,
        pad: String,
        backend: BotBackend,
        runID: UUID,
        enforceGap: (Double) -> Void,
        log: ((String) -> Void)? = nil
    ) {
        let targetMap = Self.normalizeMapName(map)
        guard !targetMap.isEmpty, !targetMap.contains("[") else { return }
        let curMap = Self.normalizeMapName(callOnBackend(backend) { backend.mapName })
        guard curMap != targetMap else { return }
        enforceGap(1.8)
        guard !isCancelled(runID) else { return }
        let destCell = cell.isEmpty ? "Enter" : cell
        let destPad = pad.isEmpty ? "Spawn" : pad
        log?("Joining \(map) (\(destCell))")
        callOnBackend(backend) { backend.join(map, cell: destCell, pad: destPad) }
        var waited = 0
        while !isCancelled(runID) && waited < 4500 {
            sleepInterruptible(300, runID: runID)
            waited += 300
            if Self.normalizeMapName(callOnBackend(backend) { backend.mapName }) == targetMap {
                break
            }
        }
    }

    func killOne(
        monster: String,
        backend: BotBackend,
        bridge: PlayerBridge,
        runID: UUID,
        maxAttempts: Int = 100,
        pollMs: Int = 360
    ) {
        let target = monster.isEmpty ? "*" : monster
        var attempts = 0
        while !isCancelled(runID) && attempts < maxAttempts {
            let state: (alivePlayer: Bool, aliveTarget: Bool) = callOnBackend(backend) {
                guard backend.alive else { return (false, true) }
                let mons = backend.availableMonsters().filter { $0.alive }
                let found = (target == "*")
                    ? !mons.isEmpty
                    : mons.contains { $0.name.localizedCaseInsensitiveContains(target) }
                if found {
                    _ = backend.attack(name: target)
                    let rotation = backend.isRawTcp ? [1, 2, 3, 4] : bridge.activeSkillIndices()
                    backend.useSkillRotation(rotation)
                }
                return (true, found)
            }
            if !state.alivePlayer {
                sleepInterruptible(1200, runID: runID)
                attempts += 1
                continue
            }
            if !state.aliveTarget { break }
            sleepInterruptible(pollMs, runID: runID)
            attempts += 1
        }
    }

    @discardableResult
    func ensureAcceptQuest(
        _ id: Int,
        backend: BotBackend,
        runID: UUID,
        enforceGap: (Double) -> Void,
        log: ((String) -> Void)? = nil
    ) -> Bool {
        guard id > 0, !isCancelled(runID) else { return false }
        if callOnBackend(backend, { backend.isQuestInProgress(id) }) {
            return true
        }
        if let visual = backend as? SkuaBotAPI {
            let loaded = callOnBackend(backend) { visual.isQuestLoaded(id) }
            if !loaded {
                enforceGap(0.75)
                guard !isCancelled(runID) else { return false }
                callOnBackend(backend) { visual.loadQuests([id]) }
                sleepInterruptible(850, runID: runID)
            }
        }
        for attempt in 0..<5 {
            guard !isCancelled(runID) else { break }
            if callOnBackend(backend, { backend.isQuestInProgress(id) }) {
                return true
            }
            enforceGap(0.85)
            guard !isCancelled(runID) else { break }
            callOnBackend(backend) {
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
            while !isCancelled(runID) && waited < 900 {
                sleepInterruptible(180, runID: runID)
                waited += 180
                if callOnBackend(backend, { backend.isQuestInProgress(id) }) {
                    return true
                }
            }
        }
        let finalOk = callOnBackend(backend) { backend.isQuestInProgress(id) }
        if !finalOk && !isCancelled(runID) {
            log?("[Quest] Failed to accept #\(id)")
        }
        return finalOk
    }

    @discardableResult
    func ensureCompleteQuest(
        _ id: Int,
        itemId: Int = -1,
        tries: Int = 4,
        waitMs: Int = 900,
        backend: BotBackend,
        runID: UUID,
        enforceGap: (Double) -> Void,
        log: ((String) -> Void)? = nil
    ) -> Bool {
        guard id > 0, !isCancelled(runID) else { return false }
        let attempts = max(1, tries)
        let pollLimit = max(700, waitMs)
        for attempt in 0..<attempts {
            guard !isCancelled(runID) else { break }
            enforceGap(0.85)
            guard !isCancelled(runID) else { break }
            callOnBackend(backend) {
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
            while !isCancelled(runID) && waited < pollLimit {
                sleepInterruptible(180, runID: runID)
                waited += 180
                if !callOnBackend(backend, { backend.isQuestInProgress(id) }) {
                    log?("[Quest] Turned in #\(id)")
                    return true
                }
            }
        }
        return !callOnBackend(backend) { backend.isQuestInProgress(id) }
    }
}
