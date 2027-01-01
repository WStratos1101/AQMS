import Foundation

struct SkuaMonster: Identifiable {
    let mapID: Int
    let monID: Int
    let name: String
    let hp: Int
    let maxHP: Int
    let cell: String
    let alive: Bool

    var id: Int { mapID != 0 ? mapID : monID }
}

struct SkuaItem {
    let id: Int
    let charItemId: Int
    let name: String
    let quantity: Int
    let equipped: Bool
    let slot: String
}

struct SkuaServer: Identifiable {
    let name: String
    let ip: String
    let port: Int
    let playerCount: Int
    let online: Bool
    let rawDict: [String: Any]

    var id: String { name }
}

final class SkuaBotAPI {
    private unowned let bridge: PlayerBridge

    init(bridge: PlayerBridge) {
        self.bridge = bridge
    }

    @discardableResult
    func call(_ name: String, _ args: [Any] = []) -> String {
        let json: String
        if args.isEmpty {
            json = "[]"
        } else if let data = try? JSONSerialization.data(withJSONObject: args),
                  let str = String(data: data, encoding: .utf8) {
            json = str
        } else {
            json = "[]"
        }
        return bridge.callExternal(name: name, argsJson: json)
    }

    func getObject(_ path: String) -> Any? {
        let raw = call("getGameObject", [path])
        return decodeJsonFragment(raw)
    }

    private func decodeJsonFragment(_ raw: String) -> Any? {
        guard let data = raw.data(using: .utf8) else { return nil }
        guard let parsed = try? JSONSerialization.jsonObject(with: data, options: [.fragmentsAllowed]) else {
            return nil
        }

        if let innerStr = parsed as? String {
            if innerStr == "null" || innerStr == "undefined" { return nil }
            if let innerData = innerStr.data(using: .utf8),
               let innerObj = try? JSONSerialization.jsonObject(with: innerData, options: [.fragmentsAllowed]) {
                return (innerObj is NSNull) ? nil : innerObj
            }
            return innerStr
        }
        return (parsed is NSNull) ? nil : parsed
    }

    func getString(_ path: String) -> String {
        let obj = getObject(path)
        if let s = obj as? String {
            let trimmed = s.trimmingCharacters(in: .whitespacesAndNewlines)
            if trimmed == "null" || trimmed == "undefined" { return "" }
            return trimmed
        }
        if let n = obj as? NSNumber { return n.stringValue }
        return ""
    }

    func getInt(_ path: String) -> Int {
        let obj = getObject(path)
        if let n = obj as? NSNumber { return n.intValue }
        if let s = obj as? String, let d = Double(s) { return Int(d) }
        return 0
    }

    func getBool(_ path: String) -> Bool {
        let obj = getObject(path)
        if let b = obj as? Bool { return b }
        if let n = obj as? NSNumber { return n.boolValue }
        if let s = obj as? String { return s.lowercased() == "true" || s == "1" }
        return false
    }

    func setObject(_ path: String, _ value: Any) {
        _ = call("setGameObject", [path, value])
    }

    @discardableResult
    func callGameFunction(_ path: String, _ args: [Any] = []) -> String {
        if args.isEmpty {
            return call("callGameFunction0", [path])
        }
        return call("callGameFunction", [path] + args)
    }

    private func parseBool(_ raw: String) -> Bool {
        let trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
            .replacingOccurrences(of: "\"", with: "")
            .lowercased()
        return trimmed == "true" || trimmed == "1"
    }

    private func parseInt(_ raw: String) -> Int {
        let trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
            .replacingOccurrences(of: "\"", with: "")
        return Int(Double(trimmed) ?? 0)
    }

    private func parseMonsters(_ raw: String) -> [SkuaMonster] {
        guard let arr = decodeJsonFragment(raw) as? [[String: Any]] else { return [] }
        return arr.map { d in
            let hp = (d["intHP"] as? NSNumber)?.intValue ?? Int("\(d["intHP"] ?? 0)") ?? 0
            let maxHP = (d["intHPMax"] as? NSNumber)?.intValue ?? Int("\(d["intHPMax"] ?? 0)") ?? 0
            let mapID = (d["MonMapID"] as? NSNumber)?.intValue ?? Int("\(d["MonMapID"] ?? 0)") ?? 0
            let monID = (d["MonID"] as? NSNumber)?.intValue ?? Int("\(d["MonID"] ?? 0)") ?? 0
            let name = (d["strMonName"] as? String) ?? ""
            let cell = (d["strFrame"] as? String) ?? ""
            let alive = (d["bAlive"] as? Bool) ?? (hp > 0)
            return SkuaMonster(mapID: mapID, monID: monID, name: name, hp: hp, maxHP: maxHP, cell: cell, alive: alive)
        }
    }

    func login(username: String, password: String) {
        _ = call("killLoginModals")
        _ = callGameFunction("login", [username, password])
    }

    func logout() {
        _ = callGameFunction("logout")
        _ = call("resetConnectionState")
        _ = callGameFunction("gotoAndPlay", ["Login"])
    }

    func loadPolicyFiles() {
        _ = call("loadPolicyFiles")
    }

    func killLoginModals() {
        _ = call("killLoginModals")
    }

    func getServers() -> [SkuaServer] {
        guard let arr = getObject("serialCmd.servers") as? [[String: Any]] else { return [] }
        return arr.map { d in
            let name = (d["sName"] as? String) ?? ""
            let ip = (d["sIP"] as? String) ?? ""
            let port = (d["iPort"] as? NSNumber)?.intValue ?? Int("\(d["iPort"] ?? 5588)") ?? 5588
            let count = (d["iCount"] as? NSNumber)?.intValue ?? 0
            let online = ((d["bOnline"] as? NSNumber)?.intValue ?? 1) != 0
            return SkuaServer(name: name, ip: ip, port: port, playerCount: count, online: online, rawDict: d)
        }
    }

    @discardableResult
    func clickServer(_ name: String) -> Bool {
        parseBool(call("clickServer", [name]))
    }

    @discardableResult
    func connectToServer(_ server: SkuaServer) -> Bool {
        guard let data = try? JSONSerialization.data(withJSONObject: server.rawDict),
              let json = String(data: data, encoding: .utf8) else {
            return false
        }
        return parseBool(call("connectToServer", [json]))
    }

    var isLoggedIn: Bool { parseBool(call("isLoggedIn")) }
    var isKicked: Bool { parseBool(call("isKicked")) }
    var username: String {
        for path in ["world.myAvatar.objData.strUsername", "world.strUsername", "sfc.myUserName"] {
            let u = getString(path)
            if !u.isEmpty && u != path { return u }
        }
        return ""
    }
    var health: Int {
        let v = getInt("world.myAvatar.dataLeaf.intHP")
        return v > 0 ? v : getInt("world.myAvatar.objData.intHP")
    }
    var maxHealth: Int {
        let v = getInt("world.myAvatar.dataLeaf.intHPMax")
        return v > 0 ? v : getInt("world.myAvatar.objData.intHPMax")
    }
    var mana: Int {
        let v = getInt("world.myAvatar.dataLeaf.intMP")
        return v > 0 ? v : getInt("world.myAvatar.objData.intMP")
    }
    var maxMana: Int {
        let v = getInt("world.myAvatar.dataLeaf.intMPMax")
        return v > 0 ? v : getInt("world.myAvatar.objData.intMPMax")
    }
    var level: Int {
        let v = getInt("world.myAvatar.dataLeaf.intLevel")
        return v > 0 ? v : getInt("world.myAvatar.objData.intLevel")
    }
    var gold: Int { getInt("world.myAvatar.objData.intGold") }
    var isMember: Bool {
        guard let obj = getObject("world.myAvatar.objData.iUpgDays") else { return false }
        if let n = obj as? NSNumber { return n.intValue >= 0 }
        if let s = obj as? String, let v = Int(s) { return v >= 0 }
        return false
    }
    var cell: String { getString("world.strFrame") }
    var pad: String { getString("world.strPad") }
    var currentClass: String { getString("world.myAvatar.objData.strClassName") }
    var classRank: Int {
        let r = getInt("world.myAvatar.objData.iRank")
        return r > 0 ? r : 1
    }
    var hasTarget: Bool { targetMonster() != nil }
    var alive: Bool { health > 0 }
    var inCombat: Bool { getInt("world.myAvatar.dataLeaf.intState") == 2 }
    var isWorldLoaded: Bool { !mapName.isEmpty && isLoggedIn }

    func hasAchievement(id: Int, field: String = "ia0") -> Bool {
        guard id >= 0, !field.isEmpty else { return false }
        return parseInt(callGameFunction("world.getAchievement", [field, id])) > 0
    }

    func abandonQuest(_ id: Int) {
        guard id > 0 else { return }
        _ = callGameFunction("world.abandonQuest", [id])
    }

    func factions() -> [[String: Any]] {
        guard let arr = getObject("world.myAvatar.factions") as? [[String: Any]] else { return [] }
        return arr.map { d in
            let id = (d["FactionID"] as? NSNumber)?.intValue ?? Int("\(d["FactionID"] ?? 0)") ?? 0
            let name = ((d["sName"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            let rank = (d["iRank"] as? NSNumber)?.intValue ?? Int("\(d["iRank"] ?? 0)") ?? 0
            let totalRep = (d["iRep"] as? NSNumber)?.intValue ?? Int("\(d["iRep"] ?? 0)") ?? 0
            let rep = (d["iSpillRep"] as? NSNumber)?.intValue ?? Int("\(d["iSpillRep"] ?? 0)") ?? 0
            let reqRep = (d["iRepToRank"] as? NSNumber)?.intValue ?? Int("\(d["iRepToRank"] ?? 0)") ?? 0
            return [
                "ID": id, "Name": name, "Rank": rank,
                "TotalRep": totalRep, "Rep": rep,
                "RequiredRep": reqRep, "RemainingRep": max(0, reqRep - rep)
            ]
        }
    }

    func factionRank(_ name: String) -> Int {
        let lower = name.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard !lower.isEmpty else { return 0 }
        for f in factions() {
            if let fn = (f["Name"] as? String)?.lowercased(), fn == lower {
                return (f["Rank"] as? Int) ?? 0
            }
        }
        return 0
    }

    var isShopLoaded: Bool {
        guard let obj = getObject("world.shopinfo") as? [String: Any] else { return false }
        let sid = (obj["ShopID"] as? NSNumber)?.intValue ?? Int("\(obj["ShopID"] ?? 0)") ?? 0
        return sid > 0
    }

    var shopId: Int { getInt("world.shopinfo.ShopID") }
    var shopName: String { getString("world.shopinfo.sName") }

    func shopItems() -> [[String: Any]] {
        guard let arr = getObject("world.shopinfo.items") as? [[String: Any]] else { return [] }
        return arr.map { d in
            let itemId = (d["ItemID"] as? NSNumber)?.intValue ?? Int("\(d["ItemID"] ?? 0)") ?? 0
            let shopItemId = (d["ShopItemID"] as? NSNumber)?.intValue ?? Int("\(d["ShopItemID"] ?? 0)") ?? 0
            let name = ((d["sName"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            let qty = max(1, (d["iQty"] as? NSNumber)?.intValue ?? Int("\(d["iQty"] ?? 1)") ?? 1)
            let maxStack = max(1, (d["iStk"] as? NSNumber)?.intValue ?? Int("\(d["iStk"] ?? 1)") ?? 1)
            let cost = (d["iCost"] as? NSNumber)?.intValue ?? Int("\(d["iCost"] ?? 0)") ?? 0
            let lvl = (d["iLvl"] as? NSNumber)?.intValue ?? Int("\(d["iLvl"] ?? 1)") ?? 1
            let upg = ((d["bUpg"] as? NSNumber)?.intValue ?? Int("\(d["bUpg"] ?? 0)") ?? 0) != 0
            let coins = ((d["bCoins"] as? NSNumber)?.intValue ?? Int("\(d["bCoins"] ?? 0)") ?? 0) != 0
            let catStr = ((d["sType"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            let faction = (d["sFaction"] as? String) ?? ""
            let reqRep = (d["iReqRep"] as? NSNumber)?.intValue ?? Int("\(d["iReqRep"] ?? 0)") ?? 0
            var reqs: [[String: Any]] = []
            if let turnin = d["turnin"] as? [[String: Any]] {
                for r in turnin {
                    let rid = (r["ItemID"] as? NSNumber)?.intValue ?? Int("\(r["ItemID"] ?? 0)") ?? 0
                    let rname = ((r["sName"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
                    let rqty = max(1, (r["iQty"] as? NSNumber)?.intValue ?? Int("\(r["iQty"] ?? 1)") ?? 1)
                    let rtemp = ((r["bTemp"] as? NSNumber)?.intValue ?? Int("\(r["bTemp"] ?? 0)") ?? 0) != 0
                    reqs.append(["ID": rid, "Name": rname, "Quantity": rqty, "Temp": rtemp])
                }
            }
            return [
                "ID": itemId,
                "ShopItemID": shopItemId,
                "Name": name,
                "Quantity": qty,
                "MaxStack": maxStack,
                "Cost": cost,
                "Level": lvl,
                "Upgrade": upg,
                "Coins": coins,
                "CategoryString": catStr,
                "Category": Self.itemCategoryCode(catStr),
                "Faction": faction,
                "RequiredReputation": reqRep,
                "Requirements": reqs
            ]
        }
    }

    func sellItem(_ idOrName: Any) {
        let items = inventoryItems()
        let match: SkuaItem?
        if let numId = idOrName as? Int, numId > 0 {
            match = items.first(where: { $0.id == numId })
        } else {
            let s = "\(idOrName)".trimmingCharacters(in: .whitespacesAndNewlines)
            if let numId = Int(s), numId > 0 {
                match = items.first(where: { $0.id == numId })
            } else {
                let lower = s.lowercased()
                match = items.first(where: { $0.name.lowercased() == lower })
            }
        }
        guard let item = match, item.id > 0 else { return }
        _ = callGameFunction("world.sendSellItemRequest", [["ItemID": item.id, "CharItemID": item.charItemId, "iQty": item.quantity]])
    }

    func tempInventoryItems() -> [[String: Any]] {
        guard let arr = getObject("world.myAvatar.tempitems") as? [[String: Any]] else { return [] }
        return arr.map { d in
            [
                "ID": (d["ItemID"] as? NSNumber)?.intValue ?? Int("\(d["ItemID"] ?? 0)") ?? 0,
                "Name": ((d["sName"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines),
                "Quantity": (d["iQty"] as? NSNumber)?.intValue ?? Int("\(d["iQty"] ?? 1)") ?? 1,
                "Temp": true
            ]
        }
    }

    func houseItems() -> [SkuaItem] {
        parseItems(getObject("world.myAvatar.houseitems"))
    }

    func houseContains(_ name: String, quantity: Int = 1) -> Bool {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        if let numId = Int(trimmed), numId > 0 {
            return houseItems().filter { $0.id == numId }.reduce(0) { $0 + $1.quantity } >= quantity
        }
        let lower = trimmed.lowercased()
        return houseItems().filter { $0.name.lowercased() == lower }.reduce(0) { $0 + $1.quantity } >= quantity
    }

    var isBankLoaded: Bool {
        if bridge.bankLoadedFromPacket { return true }
        if let arr = getObject("world.bankinfo.items") as? [[String: Any]] {
            return !arr.isEmpty
        }
        return false
    }

    func currentDrops() -> [String] {
        Array(bridge.activeDrops.values)
    }

    func sendDropPickup(itemId: Int) {
        guard itemId > 0 else { return }
        _ = callGameFunction("sfc.sendString", ["%xt%zm%getDrop%\(roomId)%\(itemId)%"])
    }

    func pickupMatchingDrops(_ names: [String]) {
        guard !names.isEmpty, !bridge.activeDrops.isEmpty else { return }
        let wanted = Set(names.map { $0.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() })
        for (itemId, dropName) in bridge.activeDrops {
            if wanted.contains(dropName.lowercased()) || wanted.contains("\(itemId)") {
                sendDropPickup(itemId: itemId)
            }
        }
    }

    func activeDropId(matching nameOrId: String) -> Int? {
        let trimmed = nameOrId.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return nil }
        if let numId = Int(trimmed), numId > 0, bridge.activeDrops[numId] != nil {
            return numId
        }
        let lower = trimmed.lowercased()
        return bridge.activeDrops.first(where: { $0.value.lowercased() == lower })?.key
    }

    static func itemCategoryCode(_ typeStr: String) -> Int {
        switch typeStr.lowercased() {
        case "sword": return 0
        case "axe": return 1
        case "dagger": return 2
        case "gun": return 3
        case "bow": return 4
        case "mace": return 5
        case "polearm": return 6
        case "staff": return 7
        case "wand": return 8
        case "class": return 9
        case "armor": return 10
        case "helm": return 11
        case "cape": return 12
        case "pet": return 13
        case "amulet": return 14
        case "necklace": return 15
        case "note": return 16
        case "resource": return 17
        case "item": return 18
        case "quest item": return 19
        case "serveruse": return 20
        case "house": return 21
        case "wall item": return 22
        case "floor item": return 23
        case "enhancement": return 24
        case "misc": return 25
        case "gauntlet": return 26
        case "handgun": return 27
        case "rifle": return 28
        case "whip": return 29
        default: return 30
        }
    }

    func walkTo(x: Int, y: Int, speed: Int = 8) {
        _ = call("walkTo", [x, y, speed])
    }

    func untargetSelf() {
        _ = call("untargetSelf")
    }

    func rest() {
        _ = callGameFunction("world.rest")
    }

    var mapName: String { getString("world.strMapName") }
    var mapFullName: String { getString("world.strAreaName") }
    var roomId: Int {
        let r = getInt("world.curRoom")
        return r > 0 ? r : 1
    }

    func join(_ map: String, cell: String = "Enter", pad: String = "Spawn") {
        var trimmed = map.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }

        if trimmed.lowercased().contains("-1e9") {
            let base = trimmed.split(separator: "-", maxSplits: 1).first.map(String.init) ?? trimmed
            trimmed = "\(base)-100000"
        }
        let user = username
        if !user.isEmpty {
            let pkt = "%xt%zm%cmd%\(roomId)%tfer%\(user)%\(trimmed)%\(cell)%\(pad)%"
            _ = callGameFunction("sfc.sendString", [pkt])
        } else {
            _ = callGameFunction("world.gotoTown", [trimmed, cell, pad])
        }
    }

    func jump(cell: String, pad: String = "Left") {
        _ = call("jumpCorrectRoom", [cell, pad, true, false])
    }

    func reloadMap() {
        let current = mapName
        if !current.isEmpty {
            join(current, cell: cell.isEmpty ? "Enter" : cell, pad: pad.isEmpty ? "Spawn" : pad)
        }
    }

    func availableMonsters() -> [SkuaMonster] {
        parseMonsters(call("availableMonsters"))
    }

    func allMapMonsters() -> [SkuaMonster] {
        parseMonsters(call("getMonsters"))
    }

    func targetMonster() -> SkuaMonster? {
        guard let d = decodeJsonFragment(call("getTargetMonster")) as? [String: Any],
              let name = d["strMonName"] as? String, !name.isEmpty else {
            return nil
        }
        let hp = (d["intHP"] as? NSNumber)?.intValue ?? 0
        let maxHP = (d["intHPMax"] as? NSNumber)?.intValue ?? 0
        let mapID = (d["MonMapID"] as? NSNumber)?.intValue ?? 0
        let monID = (d["MonID"] as? NSNumber)?.intValue ?? 0
        let cell = (d["strFrame"] as? String) ?? ""
        return SkuaMonster(mapID: mapID, monID: monID, name: name, hp: hp, maxHP: maxHP, cell: cell, alive: hp > 0)
    }

    @discardableResult
    func attack(name: String) -> Bool {
        parseBool(call("attackMonsterName", [name]))
    }

    @discardableResult
    func attack(id: Int) -> Bool {
        parseBool(call("attackMonsterID", [id]))
    }

    @discardableResult
    func select(name: String) -> Bool {
        parseBool(call("selectMonsterName", [name]))
    }

    @discardableResult
    func select(id: Int) -> Bool {
        parseBool(call("selectMonsterID", [id]))
    }

    func cancelTarget() {
        _ = callGameFunction("world.cancelTarget")
    }

    func canUseSkill(index: Int) -> Bool {
        parseBool(call("canUseSkill", [index]))
    }

    @discardableResult
    func useSkill(index: Int) -> Bool {
        parseBool(call("useSkill", [index]))
    }

    func useSkillRotation(_ indices: [Int] = [1, 2, 3, 4]) {
        for idx in indices {
            if canUseSkill(index: idx) {
                _ = useSkill(index: idx)
                break
            }
        }
    }

    func loadQuests(_ ids: [Int]) {
        guard !ids.isEmpty else { return }
        _ = callGameFunction("world.showQuests", [ids.map(String.init).joined(separator: ","), "q"])
    }

    func acceptQuest(_ id: Int) {
        guard id > 0 else { return }
        _ = callGameFunction("world.acceptQuest", [id])
    }

    func acceptQuestPacket(_ id: Int) {
        guard id > 0 else { return }
        sendPacket("%xt%zm%acceptQuest%\(roomId)%\(id)%")
    }

    func completeQuest(_ id: Int, itemId: Int = -1, special: Bool = false) {
        guard id > 0 else { return }
        let chosen = itemId > 0 ? itemId : -1
        _ = callGameFunction("world.tryQuestComplete", [id, chosen, special])
    }

    func completeQuestPacket(_ id: Int, itemId: Int = -1, special: Bool = false, turnIns: Int = 1) {
        guard id > 0 else { return }
        let chosen = itemId > 0 ? itemId : -1
        let count = max(1, turnIns)
        sendPacket("%xt%zm%tryQuestComplete%\(roomId)%\(id)%\(chosen)%\(special ? "true" : "false")%\(count)%wvz%")
    }

    func isQuestInProgress(_ id: Int) -> Bool {
        guard id > 0 else { return false }
        if parseBool(callGameFunction("world.isQuestInProgress", [id])) {
            return true
        }
        let st = getString("world.questTree.\(id).status").lowercased()
        return st == "p" || st == "c"
    }

    func canCompleteQuest(_ id: Int) -> Bool {
        guard id > 0 else { return false }
        let status = getString("world.questTree.\(id).status").lowercased()
        if status == "c" {
            return true
        }
        guard isQuestInProgress(id) else {
            return false
        }
        guard let q = getQuestData(id),
              let reqs = q["Requirements"] as? [[String: Any]] else {
            return false
        }
        if reqs.isEmpty {
            return true
        }
        for r in reqs {
            let itemId = (r["ID"] as? Int) ?? 0
            let name = (r["Name"] as? String) ?? ""
            let qty = max(1, (r["Quantity"] as? Int) ?? 1)
            let isTemp = (r["Temp"] as? Bool) ?? false
            if isTemp {
                if tempInventoryQuantity(name) < qty { return false }
            } else {
                let byId = itemId > 0 ? inventoryQuantity("\(itemId)") : 0
                let byName = !name.isEmpty ? inventoryQuantity(name) : 0
                if max(byId, byName) < qty { return false }
            }
        }
        return true
    }

    func isQuestLoaded(_ id: Int) -> Bool {
        guard id > 0 else { return false }
        return getObject("world.questTree.\(id)") != nil
    }

    func ensureAccept(_ id: Int) {
        guard id > 0 else { return }
        if !isQuestInProgress(id) {
            if isQuestLoaded(id) {
                acceptQuest(id)
            } else {
                acceptQuestPacket(id)
            }
        }
    }

    func ensureComplete(_ id: Int, itemId: Int = -1) {
        guard id > 0 else { return }
        if isQuestLoaded(id) {
            completeQuest(id, itemId: itemId, special: false)
        } else {
            completeQuestPacket(id, itemId: itemId, special: false, turnIns: 1)
        }
    }

    func isDailyComplete(_ id: Int) -> Bool {
        guard id > 0, let raw = getObject("world.questTree.\(id)") as? [String: Any] else { return false }
        let field = (raw["sField"] as? String) ?? ""
        let index = (raw["iIndex"] as? NSNumber)?.intValue ?? Int("\(raw["iIndex"] ?? -1)") ?? -1
        guard !field.isEmpty, index >= 0 else { return false }
        return parseInt(callGameFunction("world.getAchievement", [field, index])) > 0
    }

    func hasBeenCompleted(_ id: Int) -> Bool {
        guard id > 0, let raw = getObject("world.questTree.\(id)") as? [String: Any] else { return false }
        let slot = (raw["iSlot"] as? NSNumber)?.intValue ?? Int("\(raw["iSlot"] ?? -1)") ?? -1
        let val = (raw["iValue"] as? NSNumber)?.intValue ?? Int("\(raw["iValue"] ?? 0)") ?? 0
        guard slot >= 0 else { return false }
        return parseInt(callGameFunction("world.getQuestValue", [slot])) >= val
    }

    func isQuestUnlocked(_ id: Int) -> Bool {
        guard id > 0, let raw = getObject("world.questTree.\(id)") as? [String: Any] else { return true }
        let slot = (raw["iSlot"] as? NSNumber)?.intValue ?? Int("\(raw["iSlot"] ?? -1)") ?? -1
        let val = (raw["iValue"] as? NSNumber)?.intValue ?? Int("\(raw["iValue"] ?? 0)") ?? 0
        if slot < 0 { return true }
        return parseInt(callGameFunction("world.getQuestValue", [slot])) >= (val - 1)
    }

    func getQuestData(_ id: Int) -> [String: Any]? {
        guard let raw = getObject("world.questTree.\(id)") as? [String: Any] else { return nil }
        let name = (raw["sName"] as? String) ?? "Quest \(id)"
        let status = (raw["status"] as? String) ?? ""
        var reqs: [[String: Any]] = []
        if let turnin = raw["turnin"] as? [[String: Any]] {
            let oItems = (raw["oItems"] as? [String: [String: Any]]) ?? [:]
            for t in turnin {
                let itemId = (t["ItemID"] as? NSNumber)?.intValue ?? Int("\(t["ItemID"] ?? 0)") ?? 0
                let qty = (t["iQty"] as? NSNumber)?.intValue ?? Int("\(t["iQty"] ?? 1)") ?? 1
                let meta = oItems["\(itemId)"]
                let itemName = (meta?["sName"] as? String) ?? ""
                let isTemp = ((meta?["bTemp"] as? NSNumber)?.intValue ?? 0) != 0
                reqs.append(["ID": itemId, "Name": itemName, "Quantity": qty, "Temp": isTemp])
            }
        }
        var rewards: [[String: Any]] = []
        if let oRewards = raw["oRewards"] as? [String: Any] {
            for (_, bucket) in oRewards {
                if let map = bucket as? [String: [String: Any]] {
                    for (_, r) in map {
                        let rid = (r["ItemID"] as? NSNumber)?.intValue ?? Int("\(r["ItemID"] ?? 0)") ?? 0
                        let rname = (r["sName"] as? String) ?? ""
                        let rqty = (r["iQty"] as? NSNumber)?.intValue ?? Int("\(r["iQty"] ?? 1)") ?? 1
                        if rid > 0 || !rname.isEmpty {
                            rewards.append(["ID": rid, "Name": rname, "Quantity": rqty])
                        }
                    }
                }
            }
        } else if let rewardArr = raw["reward"] as? [[String: Any]] {
            for r in rewardArr {
                let rid = (r["ItemID"] as? NSNumber)?.intValue ?? Int("\(r["ItemID"] ?? 0)") ?? 0
                let rname = (r["sName"] as? String) ?? ""
                let rqty = (r["iQty"] as? NSNumber)?.intValue ?? Int("\(r["iQty"] ?? 1)") ?? 1
                if rid > 0 || !rname.isEmpty {
                    rewards.append(["ID": rid, "Name": rname, "Quantity": rqty])
                }
            }
        }
        return [
            "ID": id,
            "Name": name,
            "Status": status,
            "Requirements": reqs,
            "Rewards": rewards,
            "AcceptRequirements": []
        ]
    }

    var inventoryBagUsedSlots: Int { parseInt(call("inventoryBagUsedSlots")) }
    var inventoryMiscUsedSlots: Int { parseInt(call("inventoryMiscUsedSlots")) }

    func rawAuras(forTarget: Bool) -> [[String: Any]] {
        let path = forTarget ? "world.myAvatar.target.dataLeaf.auras" : "world.myAvatar.dataLeaf.auras"
        return (getObject(path) as? [[String: Any]]) ?? []
    }

    private func parseItems(_ obj: Any?) -> [SkuaItem] {
        guard let arr = obj as? [[String: Any]] else { return [] }
        return arr.map { d in
            SkuaItem(
                id: (d["ItemID"] as? NSNumber)?.intValue ?? Int("\(d["ItemID"] ?? 0)") ?? 0,
                charItemId: (d["CharItemID"] as? NSNumber)?.intValue ?? Int("\(d["CharItemID"] ?? 0)") ?? 0,
                name: (d["sName"] as? String) ?? "",
                quantity: (d["iQty"] as? NSNumber)?.intValue ?? Int("\(d["iQty"] ?? 1)") ?? 1,
                equipped: ((d["bEquip"] as? NSNumber)?.intValue ?? 0) != 0,
                slot: ((d["sES"] as? String) ?? (d["sType"] as? String) ?? "").lowercased()
            )
        }
    }

    func inventoryItems() -> [SkuaItem] {
        parseItems(getObject("world.myAvatar.items"))
    }

    func bankItems() -> [SkuaItem] {
        parseItems(getObject("world.bankinfo.items"))
    }

    func loadBank() {
        let pkt = "%xt%zm%loadBank%\(roomId)%All%"
        _ = callGameFunction("sfc.sendString", [pkt])
    }

    func bankContains(_ name: String, quantity: Int = 1) -> Bool {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        if let numId = Int(trimmed), numId > 0 {
            let total = bankItems().filter { $0.id == numId }.reduce(0) { $0 + $1.quantity }
            return total >= quantity
        }
        let lower = trimmed.lowercased()
        let total = bankItems().filter { $0.name.lowercased() == lower }.reduce(0) { $0 + $1.quantity }
        return total >= quantity
    }

    func bankToInventory(_ name: String) {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        let numId = Int(trimmed)
        let lower = trimmed.lowercased()
        guard let item = bankItems().first(where: { (numId != nil && $0.id == numId!) || $0.name.lowercased() == lower }), item.id > 0 else { return }
        _ = callGameFunction("sfc.sendString", ["%xt%zm%bankToInv%\(roomId)%\(item.id)%\(item.charItemId)%"])
    }

    func inventoryToBank(_ name: String) {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        let numId = Int(trimmed)
        let lower = trimmed.lowercased()
        guard let item = inventoryItems().first(where: { (numId != nil && $0.id == numId!) || $0.name.lowercased() == lower }), item.id > 0 else { return }
        _ = callGameFunction("sfc.sendString", ["%xt%zm%bankFromInv%\(roomId)%\(item.id)%\(item.charItemId)%"])
    }

    func inventoryQuantity(_ name: String) -> Int {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        if let numId = Int(trimmed), numId > 0 {
            return inventoryItems()
                .filter { $0.id == numId }
                .reduce(0) { $0 + $1.quantity }
        }
        let lower = trimmed.lowercased()
        return inventoryItems()
            .filter { $0.name.lowercased() == lower }
            .reduce(0) { $0 + $1.quantity }
    }

    func inventoryContains(_ name: String, quantity: Int = 1) -> Bool {
        inventoryQuantity(name) >= quantity
    }

    func equipItem(_ name: String) {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        let numId = Int(trimmed)
        let lower = trimmed.lowercased()
        if let item = inventoryItems().first(where: { (numId != nil && $0.id == numId!) || $0.name.lowercased() == lower }) {
            _ = callGameFunction("world.sendEquipItemRequest", [["ItemID": item.id]])
        }
    }

    func openBank() {
        _ = callGameFunction("world.toggleBank")
    }

    func rejectDropsExcept(_ names: [String]) {
        pickupMatchingDrops(names)
        let csv = names.map { $0.lowercased() }.joined(separator: ",")
        _ = call("rejectExcept", [csv])
    }

    func buyItem(name: String, quantity: Int = 1) {
        _ = call("buyItemByName", [name, quantity])
    }

    func buyItem(id: Int, quantity: Int = 1) {
        _ = call("buyItemByID", [id, quantity])
    }

    func setDisableFX(_ enabled: Bool) {
        _ = call("disableFX", [enabled])
    }

    func setKillLag(_ enabled: Bool) {
        _ = call("killLag", [enabled])
    }

    func setHidePlayers(_ enabled: Bool) {
        _ = call("hidePlayers", [enabled])
    }

    var hasActiveCutscene: Bool {
        getInt("mcExtSWF.numChildren") > 0
    }

    func skipCutscenes() {
        _ = call("skipCutscenes")
    }

    func setDisableDeathAd(_ enabled: Bool) {
        _ = call("disableDeathAd", [enabled])
    }

    func applyInfiniteRange() {
        _ = call("infiniteRange")
    }

    func applyMagnetize() {
        _ = call("magnetize")
    }

    func setMobileControls(_ enabled: Bool) {
        let mode = enabled ? "on" : "off"
        setObject("litePreference.data.sTouchMode", mode)
        _ = callGameFunction("litePreference.flush")
        if isLoggedIn {
            _ = callGameFunction("world.mobileActive")
            _ = callGameFunction("world.mobileCls.setMode", [mode])
        }
    }

    func applyMobileUISize(_ size: Double) {
        guard size > 0 else { return }
        setObject("litePreference.data.nMobileUI", size)
        _ = callGameFunction("litePreference.flush")
        if isLoggedIn {
            _ = callGameFunction("world.mobileCls.syncHud")
        }
    }

    @discardableResult
    func cycleMobileUISize() -> Double {
        guard isLoggedIn else { return 0 }
        _ = callGameFunction("world.mobileActive")
        _ = callGameFunction("world.mobileCls.cycleSize")
        _ = callGameFunction("litePreference.flush")
        if let n = getObject("litePreference.data.nMobileUI") as? NSNumber {
            return n.doubleValue
        }
        return 0
    }
}
