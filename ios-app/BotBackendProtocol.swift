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
        let lower = name.lowercased()
        return arr.reduce(0) { acc, d in
            let sName = (d["sName"] as? String) ?? ""
            guard sName.lowercased() == lower else { return acc }
            let qty = (d["iQty"] as? NSNumber)?.intValue ?? 1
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
}
