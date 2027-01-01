// © 2026 Wstratos & Nguyen Gia Bao. All rights reserved.
// SKADI Assistant iOS — Per-Account Raw TCP Session & In-Memory AQW World State (0% GPU)

import Foundation

enum SkadiRole: String, CaseIterable, Identifiable {
    case auto = "Auto"
    case dps = "DPS"
    case heal = "Heal"
    case leech = "Leech"
    var id: String { rawValue }
}

final class SkadiSlotSession: ObservableObject, Identifiable, BotBackend {
    let id = UUID()

    @Published var username: String
    let password: String
    @Published var serverName: String
    @Published var role: SkadiRole = .auto
    @Published var statusText: String = "Offline"
    @Published var isConnected: Bool = false
    @Published var isConnecting: Bool = false
    @Published var counterActive: Bool = false

    // Thread-safe BotBackend state (read synchronously by background bot loops & SwiftUI)
    var health: Int { stateLock.withLock { syncHealth } }
    var maxHealth: Int { stateLock.withLock { syncMaxHealth } }
    var mana: Int { stateLock.withLock { syncMana } }
    var maxMana: Int { stateLock.withLock { syncMaxMana } }
    var mapName: String { stateLock.withLock { syncMapName } }
    var cell: String { stateLock.withLock { syncCell } }
    var pad: String { stateLock.withLock { syncPad } }

    private func notifyUI() {
        DispatchQueue.main.async { [weak self] in
            self?.objectWillChange.send()
        }
    }

    private let sfs = SkadiSmartFoxClient()
    private let stateLock = NSLock()

    private var _uid: Int = 0
    private var _roomId: Int = 1
    private var _actId: Int = 1
    private var _inCombat: Bool = false
    private var _isDead: Bool = false
    private var syncConnected: Bool = false
    private var syncConnecting: Bool = false
    private var syncHealth: Int = 0
    private var syncMaxHealth: Int = 0
    private var syncMana: Int = 0
    private var syncMaxMana: Int = 0
    private var syncMapName: String = ""
    private var syncCell: String = "Enter"
    private var syncPad: String = "Spawn"
    private var _monsters: [Int: SkuaMonster] = [:]
    private var _inventory: [String: (id: Int, charItemId: Int, qty: Int)] = [:]
    private var _tempInventory: [String: Int] = [:]
    private var _drops: [String: Int] = [:]
    private var _activeQuests: Set<Int> = []
    private var _questRequirements: [Int: [(id: Int, name: String, qty: Int, isTemp: Bool)]] = [:]
    private var _shopId: Int = 0
    private var _shopItems: [(itemId: Int, shopItemId: Int, name: String)] = []
    private var _skillLastUsed: [Int: Date] = [:]
    private var _lastGarSentAt: Date = .distantPast
    private var _lastRespawnAt: Date = .distantPast
    private var _lastTurnInAt: [Int: Date] = [:]
    private var _counterUntil: Date = .distantPast
    private var _lastTargetMonMapId: Int = 0
    private var _playerCells: [String: (cell: String, pad: String)] = [:]

    var onLog: ((String) -> Void)?
    var onWarning: ((String) -> Void)?
    var onOutgoingPacketForTest: ((String) -> Void)?

    func injectRawPacketForTest(_ raw: String) {
        let pkt = SkadiPacketCodec.decodeFrame(Data(raw.utf8))
        handlePacket(pkt)
    }

    // MARK: - BotBackend Conformance

    var backendLabel: String { "SKADI(\(username))" }
    var isRawTcp: Bool { true }
    var isLoggedIn: Bool { stateLock.withLock { syncConnected } }
    var alive: Bool { stateLock.withLock { !_isDead && (syncMaxHealth == 0 || syncHealth > 0) } }
    var inCombat: Bool { stateLock.withLock { _inCombat } }

    private func sendPacketInternal(_ raw: String) {
        onOutgoingPacketForTest?(raw)
        sfs.sendRaw(raw)
    }

    private func parseInt(_ val: Any?) -> Int? {
        if let n = val as? NSNumber { return n.intValue }
        if let s = val as? String {
            let t = s.trimmingCharacters(in: .whitespacesAndNewlines)
            if let i = Int(t) { return i }
            if let d = Double(t) { return Int(d) }
        }
        return nil
    }

    private func stripRoomNumber(_ map: String) -> String {
        if let dash = map.lastIndex(of: "-") {
            let suffix = map[map.index(after: dash)...]
            if !suffix.isEmpty && suffix.allSatisfy(\.isNumber) {
                return String(map[..<dash])
            }
        }
        return map
    }

    func injectDecodedPacketForTest(_ packet: SkadiDecodedPacket) {
        handlePacket(packet)
    }

    func setConnectedForTest(_ connected: Bool) {
        stateLock.withLock { syncConnected = connected }
        DispatchQueue.main.async { self.isConnected = connected }
    }

    init(username: String, password: String, serverName: String) {
        self.username = username
        self.password = password
        self.serverName = serverName

        sfs.onPacket = { [weak self] pkt in
            self?.handlePacket(pkt)
        }
        sfs.onDisconnected = { [weak self] reason in
            guard let self else { return }
            self.stateLock.withLock { self.syncConnected = false }
            DispatchQueue.main.async {
                self.isConnected = false
                self.statusText = "Disconnected (\(reason))"
            }
            self.log("Disconnected: \(reason)")
        }
    }

    deinit {
        sfs.disconnect()
    }

    private func log(_ msg: String) {
        onLog?("[\(username)] \(msg)")
    }

    // MARK: - Connect / Disconnect

    func connect() async {
        let canStart: Bool = stateLock.withLock {
            if syncConnected || syncConnecting { return false }
            syncConnecting = true
            return true
        }
        guard canStart else { return }
        defer {
            stateLock.withLock { syncConnecting = false }
            Task { @MainActor [weak self] in self?.isConnecting = false }
        }
        await MainActor.run {
            self.isConnecting = true
            self.statusText = "HTTP Login..."
        }
        let loginRes = await SkadiHttpClient.shared.login(username: username, password: password)
        guard loginRes.success else {
            let err = loginRes.errorMessage ?? "Login failed"
            await MainActor.run { self.statusText = err }
            log("HTTP login failed: \(err)")
            return
        }

        guard let targetServer = SkadiHttpClient.selectServer(loginRes.servers, requestedName: serverName) else {
            await MainActor.run { self.statusText = "No online server" }
            log("No online server found for '\(serverName)'")
            return
        }

        let clientVer = await SkadiHttpClient.shared.fetchGameVersion()
        await MainActor.run {
            self.username = loginRes.username
            self.serverName = targetServer.name
            self.statusText = "Connecting \(targetServer.name)..."
        }

        do {
            try await sfs.connectAndHandshake(
                host: targetServer.ip,
                port: targetServer.port,
                username: loginRes.username,
                token: loginRes.token,
                clientVersion: clientVer,
                onLog: { [weak self] msg in self?.log(msg) }
            )
            stateLock.withLock { self.syncConnected = true }
            await MainActor.run {
                self.isConnected = true
                self.statusText = "Online (\(targetServer.name))"
            }
        } catch {
            stateLock.withLock { self.syncConnected = false }
            await MainActor.run {
                self.isConnected = false
                self.statusText = "Err: \(error.localizedDescription)"
            }
            log("Connect error: \(error.localizedDescription)")
        }
    }

    func disconnect() {
        sfs.disconnect()
        stateLock.withLock { syncConnected = false }
        DispatchQueue.main.async {
            self.isConnected = false
            self.statusText = "Offline"
        }
    }

    // MARK: - Inbound Packet State Parser

    private func handlePacket(_ packet: SkadiDecodedPacket) {
        switch packet.kind {
        case .stringExt:
            handleStringExt(packet)
        case .jsonExt:
            handleJsonExt(packet)
        default:
            break
        }
    }

    private func handleStringExt(_ packet: SkadiDecodedPacket) {
        let parts = packet.content.split(separator: "%", omittingEmptySubsequences: false).map(String.init)
        if packet.command == "loginResponse", parts.count > 5, let uid = Int(parts[5]) {
            stateLock.withLock { _uid = uid }
        } else if packet.command == "warning" && parts.count > 4 {
            let text = parts[4]
            onWarning?(text)
            if text.localizedCaseInsensitiveContains("prepares a counter") || text.localizedCaseInsensitiveContains("counter attack") {
                stateLock.withLock { _counterUntil = Date().addingTimeInterval(6.0) }
                DispatchQueue.main.async { self.counterActive = true }
                log("Anti-Counter triggered!")
            } else if text.localizedCaseInsensitiveContains("lowers") || text.localizedCaseInsensitiveContains("normal") {
                stateLock.withLock { _counterUntil = .distantPast }
                DispatchQueue.main.async { self.counterActive = false }
            }
        } else if packet.command == "uotls", parts.count > 5 {
            let targetUser = parts[4].lowercased()
            let kvPairs = parts[5].split(separator: ",")
            var newCell: String?
            var newPad: String?
            for kv in kvPairs {
                let pair = kv.split(separator: ":", maxSplits: 1)
                guard pair.count == 2 else { continue }
                let k = String(pair[0])
                let v = String(pair[1])
                if k == "strFrame" { newCell = v }
                if k == "strPad" { newPad = v }
                if targetUser == username.lowercased() {
                    if k == "intHP", let hp = Int(v) {
                        stateLock.withLock { syncHealth = hp }
                    }
                    if k == "intHPMax", let m = Int(v) {
                        stateLock.withLock { syncMaxHealth = m }
                    }
                    if k == "intMP", let mp = Int(v) {
                        stateLock.withLock { syncMana = mp }
                    }
                    if k == "intMPMax", let m = Int(v) {
                        stateLock.withLock { syncMaxMana = m }
                    }
                    if k == "intState", let st = Int(v) {
                        stateLock.withLock {
                            _inCombat = (st == 2)
                            _isDead = (st == 0)
                        }
                    }
                }
            }
            if let c = newCell {
                let p = newPad ?? "Left"
                stateLock.withLock {
                    _playerCells[targetUser] = (c, p)
                    if targetUser == username.lowercased() {
                        syncCell = c
                        syncPad = p
                    }
                }
            }
            if targetUser == username.lowercased() {
                notifyUI()
            }
        }
    }

    private func handleJsonExt(_ packet: SkadiDecodedPacket) {
        guard let data = packet.content.data(using: .utf8),
              let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let b = root["b"] as? [String: Any],
              let o = b["o"] as? [String: Any] else {
            return
        }
        if let rid = (b["r"] as? NSNumber)?.intValue, rid > 0 {
            stateLock.withLock { _roomId = rid }
        }
        let cmd = (o["cmd"] as? String) ?? packet.command

        switch cmd {
        case "moveToArea":
            let rawArea = (o["strMapName"] as? String) ?? (o["areaName"] as? String) ?? ""
            let area = stripRoomNumber(rawArea)
            let rid = parseInt(o["areaId"]) ?? stateLock.withLock { _roomId }
            var defNames: [Int: String] = [:]
            if let monDef = o["mondef"] as? [[String: Any]] {
                for d in monDef {
                    let mid = parseInt(d["MonID"]) ?? 0
                    defNames[mid] = (d["strMonName"] as? String) ?? "Monster"
                }
            }
            // AQW stores MonMapID -> (MonID, strFrame) in `monmap`, NOT in `monBranch`!
            var monMapInfo: [Int: (monId: Int, frame: String)] = [:]
            if let monMap = o["monmap"] as? [[String: Any]] {
                for mm in monMap {
                    let mapId = parseInt(mm["MonMapID"]) ?? 0
                    let monId = parseInt(mm["MonID"]) ?? 0
                    let frame = (mm["strFrame"] as? String) ?? "Enter"
                    if mapId > 0 { monMapInfo[mapId] = (monId, frame) }
                }
            }
            var newMons: [Int: SkuaMonster] = [:]
            if let monBranch = o["monBranch"] as? [[String: Any]] {
                for m in monBranch {
                    let mapId = parseInt(m["MonMapID"]) ?? 0
                    guard mapId > 0 else { continue }
                    let mapped = monMapInfo[mapId]
                    let monId = mapped?.monId ?? parseInt(m["MonID"]) ?? 0
                    let frame = mapped?.frame ?? (m["strFrame"] as? String) ?? "Enter"
                    let hp = parseInt(m["intHP"]) ?? 100
                    let maxHp = parseInt(m["intHPMax"]) ?? hp
                    let monState = parseInt(m["intState"]) ?? (hp > 0 ? 1 : 0)
                    let name = defNames[monId] ?? "Monster \(monId)"
                    newMons[mapId] = SkuaMonster(
                        mapID: mapId,
                        monID: monId,
                        name: name,
                        hp: monState == 0 ? 0 : hp,
                        maxHP: maxHp,
                        cell: frame,
                        alive: monState != 0 && hp > 0
                    )
                }
            }
            stateLock.withLock {
                _roomId = rid
                syncMapName = area
                _monsters = newMons
                _lastTargetMonMapId = 0
                _playerCells.removeAll()
                if let uoBranch = o["uoBranch"] as? [[String: Any]] {
                    for u in uoBranch {
                        if let uoName = (u["uoName"] as? String)?.lowercased() {
                            let f = (u["strFrame"] as? String) ?? "Enter"
                            let p = (u["strPad"] as? String) ?? "Spawn"
                            _playerCells[uoName] = (f, p)
                            if uoName == username.lowercased() {
                                let hp = parseInt(u["intHP"]) ?? 0
                                let mhp = parseInt(u["intHPMax"]) ?? 0
                                let mp = parseInt(u["intMP"]) ?? 0
                                let mmp = parseInt(u["intMPMax"]) ?? 0
                                let st = parseInt(u["intState"]) ?? 1
                                syncCell = f
                                syncPad = p
                                _isDead = (st == 0) || (mhp > 0 && hp <= 0)
                                _inCombat = (st == 2)
                                if mhp > 0 { syncHealth = hp; syncMaxHealth = mhp }
                                if mmp > 0 { syncMana = mp; syncMaxMana = mmp }
                            }
                        }
                    }
                }
            }
            notifyUI()
            let uid = stateLock.withLock { _uid }
            if uid > 0 {
                sendPacketInternal("%xt%zm%retrieveUserDatas%\(rid)%\(uid)%")
                sendPacketInternal("%xt%zm%retrieveInventory%\(rid)%\(uid)%")
            }

        case "respawnMon":
            if let mapId = parseInt(o["MonMapID"] ?? o["monMapID"] ?? o["id"]), mapId > 0 {
                let hp = parseInt(o["intHP"]) ?? 0
                stateLock.withLock {
                    if let cur = _monsters[mapId] {
                        let restoredHp = hp > 0 ? hp : cur.maxHP
                        _monsters[mapId] = SkuaMonster(
                            mapID: cur.mapID, monID: cur.monID, name: cur.name,
                            hp: restoredHp, maxHP: cur.maxHP, cell: cur.cell, alive: true
                        )
                    }
                }
            }

        case "getQuests":
            if let quests = o["quests"] as? [String: [String: Any]] {
                stateLock.withLock {
                    for (k, qObj) in quests {
                        guard let qid = Int(k) else { continue }
                        var reqs: [(id: Int, name: String, qty: Int, isTemp: Bool)] = []
                        if let turnin = qObj["turnin"] as? [[String: Any]] {
                            let oItems = (qObj["oItems"] as? [String: [String: Any]]) ?? [:]
                            for t in turnin {
                                let iid = parseInt(t["ItemID"]) ?? 0
                                let qty = max(1, parseInt(t["iQty"]) ?? 1)
                                let meta = oItems["\(iid)"]
                                let iname = ((meta?["sName"] as? String) ?? (t["sName"] as? String) ?? "").lowercased()
                                let isTemp = (parseInt(meta?["bTemp"] ?? t["bTemp"]) ?? 0) != 0
                                reqs.append((iid, iname, qty, isTemp))
                            }
                        }
                        _questRequirements[qid] = reqs
                    }
                }
            }

        case "acceptQuest":
            if let qid = parseInt(o["QuestID"]), qid > 0 {
                let failed = (parseInt(o["bSuccess"]) == 0) || (parseInt(o["bitSuccess"]) == 0)
                if failed {
                    _ = stateLock.withLock { _activeQuests.remove(qid) }
                    let msg = (o["msg"] as? String) ?? (o["sMsg"] as? String) ?? "rejected"
                    log("Quest #\(qid) accept rejected: \(msg)")
                } else {
                    _ = stateLock.withLock { _activeQuests.insert(qid) }
                }
            }

        case "ccqr":
            if let qid = parseInt(o["QuestID"]), qid > 0 {
                let failed = (parseInt(o["bSuccess"]) == 0) || (parseInt(o["bitSuccess"]) == 0)
                if !failed {
                    _ = stateLock.withLock { _activeQuests.remove(qid) }
                    log("Turned in quest #\(qid)")
                } else {
                    let msg = (o["msg"] as? String) ?? (o["strMessage"] as? String) ?? (o["sMsg"] as? String) ?? ""
                    let permanent = msg.localizedCaseInsensitiveContains("missing badge")
                        || msg.localizedCaseInsensitiveContains("already completed")
                        || msg.localizedCaseInsensitiveContains("daily")
                        || msg.localizedCaseInsensitiveContains("weekly")
                        || msg.localizedCaseInsensitiveContains("one time")
                    if permanent {
                        _ = stateLock.withLock { _activeQuests.remove(qid) }
                    }
                    log("Quest #\(qid) turn-in rejected: \(msg)")
                }
            }

        case "loadShop":
            let shopObj = (o["shopinfo"] as? [String: Any]) ?? o
            let sid = parseInt(shopObj["ShopID"]) ?? 0
            var parsed: [(itemId: Int, shopItemId: Int, name: String)] = []
            if let items = shopObj["items"] as? [[String: Any]] {
                for it in items {
                    let iid = parseInt(it["ItemID"]) ?? 0
                    let siid = parseInt(it["ShopItemID"]) ?? 0
                    let name = ((it["sName"] as? String) ?? "").lowercased()
                    if iid > 0 && siid > 0 && !name.isEmpty {
                        parsed.append((iid, siid, name))
                    }
                }
            }
            stateLock.withLock {
                if sid > 0 { _shopId = sid }
                _shopItems = parsed
            }

        case "uotls":
            if let unm = (o["unm"] as? String)?.lowercased(),
               let uo = o["o"] as? [String: Any] {
                let frame = uo["strFrame"] as? String
                let padVal = uo["strPad"] as? String
                let hp = parseInt(uo["intHP"])
                let mhp = parseInt(uo["intHPMax"])
                let mp = parseInt(uo["intMP"])
                let mmp = parseInt(uo["intMPMax"])
                let st = parseInt(uo["intState"])
                stateLock.withLock {
                    if let frame {
                        let p = padVal ?? _playerCells[unm]?.pad ?? "Left"
                        _playerCells[unm] = (frame, p)
                        if unm == username.lowercased() {
                            syncCell = frame
                            syncPad = p
                        }
                    }
                    if unm == username.lowercased() {
                        if let hp { syncHealth = hp; if hp > 0 { _isDead = false } else if syncMaxHealth > 0 { _isDead = true } }
                        if let mhp { syncMaxHealth = mhp }
                        if let mp { syncMana = mp }
                        if let mmp { syncMaxMana = mmp }
                        if let st { _inCombat = (st == 2); _isDead = (st == 0) }
                    }
                }
                if unm == username.lowercased() {
                    notifyUI()
                }
            }

        case "mtls":
            if let idVal = parseInt(o["id"]),
               let monObj = o["o"] as? [String: Any] {
                stateLock.withLock {
                    if let cur = _monsters[idVal] {
                        let hp = parseInt(monObj["intHP"]) ?? cur.hp
                        let maxHp = parseInt(monObj["intHPMax"]) ?? cur.maxHP
                        _monsters[idVal] = SkuaMonster(mapID: cur.mapID, monID: cur.monID, name: cur.name, hp: hp, maxHP: maxHp, cell: cur.cell, alive: hp > 0)
                    }
                }
            }

        case "ct":
            if let mMap = o["m"] as? [String: [String: Any]] {
                stateLock.withLock {
                    for (k, v) in mMap {
                        guard let mapId = Int(k), let cur = _monsters[mapId] else { continue }
                        let hp = parseInt(v["intHP"]) ?? cur.hp
                        let maxHp = parseInt(v["intHPMax"]) ?? cur.maxHP
                        _monsters[mapId] = SkuaMonster(mapID: cur.mapID, monID: cur.monID, name: cur.name, hp: hp, maxHP: maxHp, cell: cur.cell, alive: hp > 0)
                    }
                }
            }
            if let pMap = o["p"] as? [String: [String: Any]],
               let myData = pMap.first(where: { $0.key.caseInsensitiveCompare(username) == .orderedSame })?.value {
                let hp = parseInt(myData["intHP"])
                let mp = parseInt(myData["intMP"])
                let st = parseInt(myData["intState"])
                stateLock.withLock {
                    if let hp { syncHealth = hp; if hp > 0 { _isDead = false } else if syncMaxHealth > 0 { _isDead = true } }
                    if let mp { syncMana = mp }
                    if let st { _inCombat = (st == 2); _isDead = (st == 0) }
                }
                notifyUI()
            }

        case "loadInventoryBig":
            if let items = o["items"] as? [[String: Any]] {
                stateLock.withLock {
                    _inventory.removeAll()
                    for item in items {
                        let name = ((item["sName"] as? String) ?? "").lowercased()
                        let id = parseInt(item["ItemID"]) ?? 0
                        let cid = parseInt(item["CharItemID"]) ?? 0
                        let qty = parseInt(item["iQty"]) ?? 1
                        if !name.isEmpty { _inventory[name] = (id, cid, qty) }
                    }
                }
            }

        case "dropItem":
            if let items = o["items"] as? [String: [String: Any]] {
                stateLock.withLock {
                    for (_, item) in items {
                        let name = ((item["sName"] as? String) ?? "").lowercased()
                        let id = parseInt(item["ItemID"]) ?? 0
                        if !name.isEmpty && id > 0 { _drops[name] = id }
                    }
                }
            }

        case "addItems":
            if let items = o["items"] as? [String: [String: Any]] {
                stateLock.withLock {
                    for (_, item) in items {
                        let name = ((item["sName"] as? String) ?? "").lowercased()
                        let qty = parseInt(item["iQty"]) ?? 1
                        let isTemp = (parseInt(item["bTemp"]) ?? 0) == 1
                        if !name.isEmpty {
                            if isTemp {
                                _tempInventory[name] = (_tempInventory[name] ?? 0) + qty
                            } else {
                                let cur = _inventory[name] ?? (parseInt(item["ItemID"]) ?? 0, parseInt(item["CharItemID"]) ?? 0, 0)
                                _inventory[name] = (cur.id, cur.charItemId, cur.qty + qty)
                            }
                        }
                    }
                }
            }

        default:
            break
        }
    }

    func playerLocation(_ playerName: String) -> (cell: String, pad: String)? {
        stateLock.withLock { _playerCells[playerName.lowercased()] }
    }

    func isCounterPaused() -> Bool {
        let active = stateLock.withLock { Date() < _counterUntil }
        if !active && counterActive {
            DispatchQueue.main.async { self.counterActive = false }
        }
        return active
    }

    // MARK: - BotBackend Actions (Raw XT Packets)

    func join(_ map: String, cell: String = "Enter", pad: String = "Spawn") {
        var target = map.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !target.isEmpty else { return }
        if target.lowercased().contains("-1e9") {
            let base = target.split(separator: "-", maxSplits: 1).first.map(String.init) ?? target
            target = "\(base)-100000"
        }
        let rid = stateLock.withLock { _roomId }
        sendPacketInternal("%xt%zm%cmd%\(rid)%tfer%\(username)%\(target)%\(cell)%\(pad)%")
    }

    func jump(cell: String, pad: String = "Left") {
        let rid = stateLock.withLock { () -> Int in
            syncCell = cell
            syncPad = pad
            return _roomId
        }
        sendPacketInternal("%xt%zm%moveToCell%\(rid)%\(cell)%\(pad)%")
        notifyUI()
    }

    func walkTo(x: Int, y: Int, speed: Int = 8) {
        let rid = stateLock.withLock { _roomId }
        sendPacketInternal("%xt%zm%mv%\(rid)%\(x)%\(y)%\(speed)%")
    }

    func gotoPlayer(_ name: String) {
        let rid = stateLock.withLock { _roomId }
        sendPacketInternal("%xt%zm%cmd%\(rid)%goto%\(name)%")
    }

    func availableMonsters() -> [SkuaMonster] {
        return stateLock.withLock {
            _monsters.values.filter { $0.cell.caseInsensitiveCompare(syncCell) == .orderedSame }
                .sorted { $0.mapID < $1.mapID }
        }
    }

    func allMapMonsters() -> [SkuaMonster] {
        stateLock.withLock { Array(_monsters.values).sorted { $0.mapID < $1.mapID } }
    }

    @discardableResult
    func attack(name: String) -> Bool {
        if isCounterPaused() { return false }
        let candidates = availableMonsters().filter { $0.alive }
        let target: SkuaMonster?
        if name == "*" || name.isEmpty {
            target = candidates.first
        } else {
            target = candidates.first { $0.name.localizedCaseInsensitiveContains(name) }
        }
        guard let target else { return false }
        return attack(id: target.mapID)
    }

    @discardableResult
    func attack(id: Int) -> Bool {
        if isCounterPaused() { return false }
        let act: Int? = stateLock.withLock {
            let now = Date()
            if now.timeIntervalSince(_lastGarSentAt) < 0.75 { return nil }
            _lastTargetMonMapId = id
            _lastGarSentAt = now
            _skillLastUsed[0] = now
            _actId += 1
            return _actId
        }
        guard let act else { return false }
        sendPacketInternal("%xt%zm%gar%1%\(act)%aa>m:\(id)%wvz%")
        return true
    }

    func cancelTarget() {
        stateLock.withLock { _lastTargetMonMapId = 0 }
    }

    func canUseSkill(index: Int) -> Bool {
        guard !isCounterPaused() else { return false }
        let minCd: TimeInterval = (index == 0) ? 1.6 : 2.2
        return stateLock.withLock {
            let now = Date()
            if now.timeIntervalSince(_lastGarSentAt) < 0.75 { return false }
            guard let last = _skillLastUsed[index] else { return true }
            return now.timeIntervalSince(last) >= minCd
        }
    }

    @discardableResult
    func useSkill(index: Int) -> Bool {
        guard !isCounterPaused() else { return false }
        let payload: (act: Int, targetId: Int)? = stateLock.withLock {
            let now = Date()
            if now.timeIntervalSince(_lastGarSentAt) < 0.75 { return nil }
            let targetId: Int
            if _lastTargetMonMapId > 0, let m = _monsters[_lastTargetMonMapId], m.alive {
                targetId = _lastTargetMonMapId
            } else {
                targetId = _monsters.values.first(where: { $0.alive && $0.cell.caseInsensitiveCompare(syncCell) == .orderedSame })?.mapID ?? 0
            }
            guard targetId > 0 else { return nil }
            _lastTargetMonMapId = targetId
            _lastGarSentAt = now
            _skillLastUsed[index] = now
            _actId += 1
            return (_actId, targetId)
        }
        guard let payload else { return false }
        let skillRef = index == 0 ? "aa" : "a\(index)"
        sendPacketInternal("%xt%zm%gar%1%\(payload.act)%\(skillRef)>m:\(payload.targetId)%wvz%")
        return true
    }

    @discardableResult
    func useSkillOnSelf(index: Int) -> Bool {
        guard canUseSkill(index: index) else { return false }
        let payload: (act: Int, uid: Int)? = stateLock.withLock {
            guard _uid > 0 else { return nil }
            let now = Date()
            _lastGarSentAt = now
            _skillLastUsed[index] = now
            _actId += 1
            return (_actId, _uid)
        }
        guard let payload else { return false }
        let skillRef = "a\(max(1, index))"
        sendPacketInternal("%xt%zm%gar%1%\(payload.act)%\(skillRef)>p:\(payload.uid)%wvz%")
        return true
    }

    func useSkillRotation(_ indices: [Int] = [1, 2, 3, 4]) {
        for idx in indices {
            if canUseSkill(index: idx) {
                _ = useSkill(index: idx)
                return
            }
        }
        if canUseSkill(index: 0) {
            _ = useSkill(index: 0)
        }
    }

    func rest() {
        sendPacketInternal("%xt%zm%restRequest%1%%")
    }

    func respawn() {
        let payload: (rid: Int, uid: Int)? = stateLock.withLock {
            guard _uid > 0 else { return nil }
            let now = Date()
            if now.timeIntervalSince(_lastRespawnAt) < 10.5 { return nil }
            _lastRespawnAt = now
            return (_roomId, _uid)
        }
        guard let payload else { return }
        sendPacketInternal("%xt%zm%resPlayerTimed%\(payload.rid)%\(payload.uid)%")
    }

    func loadQuests(_ ids: [Int]) {
        guard !ids.isEmpty else { return }
        let rid = stateLock.withLock { _roomId }
        sendPacketInternal("%xt%zm%getQuests%\(rid)%\(ids.map(String.init).joined(separator: "%"))%")
    }

    func acceptQuest(_ id: Int) {
        let rid = stateLock.withLock { _roomId }
        _ = stateLock.withLock { _activeQuests.insert(id) }
        sendPacketInternal("%xt%zm%acceptQuest%\(rid)%\(id)%")
    }

    func completeQuest(_ id: Int, itemId: Int = -1, special: Bool = false) {
        let rid: Int? = stateLock.withLock {
            let now = Date()
            if let last = _lastTurnInAt[id], now.timeIntervalSince(last) < 1.2 { return nil }
            _lastTurnInAt[id] = now
            return _roomId
        }
        guard let rid else { return }
        let itemPart = itemId > 0 ? "\(itemId)" : "-1"
        sendPacketInternal("%xt%zm%tryQuestComplete%\(rid)%\(id)%\(itemPart)%\(special ? "true" : "false")%1%wvz%")
    }

    func isQuestInProgress(_ id: Int) -> Bool {
        stateLock.withLock { _activeQuests.contains(id) }
    }

    func canCompleteQuest(_ id: Int) -> Bool {
        stateLock.withLock {
            guard _activeQuests.contains(id) else { return false }
            guard let reqs = _questRequirements[id], !reqs.isEmpty else { return true }
            for r in reqs {
                if r.isTemp {
                    if (_tempInventory[r.name] ?? 0) < r.qty { return false }
                } else {
                    let byName = _inventory[r.name]?.qty ?? 0
                    let byId = r.id > 0 ? (_inventory.values.first(where: { $0.id == r.id })?.qty ?? 0) : 0
                    if max(byName, byId) < r.qty { return false }
                }
            }
            return true
        }
    }

    func ensureAccept(_ id: Int) {
        if !isQuestInProgress(id) { acceptQuest(id) }
    }

    func ensureComplete(_ id: Int, itemId: Int = -1) {
        completeQuest(id, itemId: itemId, special: false)
    }

    func inventoryQuantity(_ name: String) -> Int {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        return stateLock.withLock {
            if let numId = Int(trimmed), numId > 0 {
                return _inventory.values.filter { $0.id == numId }.reduce(0) { $0 + $1.qty }
            }
            return _inventory[trimmed.lowercased()]?.qty ?? 0
        }
    }

    func inventoryContains(_ name: String, quantity: Int = 1) -> Bool {
        inventoryQuantity(name) >= quantity
    }

    func tempInventoryQuantity(_ name: String) -> Int {
        stateLock.withLock { _tempInventory[name.lowercased()] ?? 0 }
    }

    func equipItem(_ name: String) {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        let payload: (rid: Int, itemId: Int)? = stateLock.withLock {
            if let numId = Int(trimmed), numId > 0 {
                return (_roomId, numId)
            }
            if let item = _inventory[trimmed.lowercased()], item.id > 0 {
                return (_roomId, item.id)
            }
            return nil
        }
        if let payload {
            sendPacketInternal("%xt%zm%equipItem%\(payload.rid)%\(payload.itemId)%")
        }
    }

    func getMapItem(_ itemId: Int) {
        let rid = stateLock.withLock { _roomId }
        sendPacketInternal("%xt%zm%getMapItem%\(rid)%\(itemId)%")
    }

    func loadShop(_ shopId: Int) {
        let rid = stateLock.withLock { _roomId }
        sendPacketInternal("%xt%zm%loadShop%\(rid)%\(shopId)%")
    }

    func buyItem(name: String, quantity: Int = 1) {
        let lower = name.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        let qty = max(1, quantity)
        let payload: (rid: Int, sid: Int, iid: Int, siid: Int)? = stateLock.withLock {
            guard _shopId > 0, let match = _shopItems.first(where: { $0.name == lower || "\( $0.itemId )" == lower }) else {
                return nil
            }
            return (_roomId, _shopId, match.itemId, match.shopItemId)
        }
        if let p = payload {
            sendPacketInternal("%xt%zm%buyItem%\(p.rid)%\(p.iid)%\(p.sid)%\(p.siid)%\(qty)%")
        } else {
            log("buyItem(\(name)): shop not loaded or item not found")
        }
    }

    func pickupDrop(_ name: String) {
        let key = name.lowercased()
        let (rid, itemId): (Int, Int?) = stateLock.withLock {
            let id = _drops.removeValue(forKey: key)
            return (_roomId, id)
        }
        if let itemId {
            sendPacketInternal("%xt%zm%getDrop%\(rid)%\(itemId)%")
        }
    }

    func rejectDropsExcept(_ names: [String]) {
        let whitelist = Set(names.map { $0.lowercased() })
        let (rid, toPickup): (Int, [Int]) = stateLock.withLock {
            var picked: [Int] = []
            for key in Array(_drops.keys) {
                if whitelist.contains(key), let id = _drops.removeValue(forKey: key) {
                    picked.append(id)
                }
            }
            return (_roomId, picked)
        }
        for itemId in toPickup {
            sendPacketInternal("%xt%zm%getDrop%\(rid)%\(itemId)%")
        }
    }

    func sendPacket(_ packet: String) {
        let rid = stateLock.withLock { _roomId }
        let rewritten = packet.replacingOccurrences(of: "-1e9", with: "\(rid)", options: .caseInsensitive)
        sendPacketInternal(rewritten)
    }

    func logout() {
        disconnect()
    }
}
