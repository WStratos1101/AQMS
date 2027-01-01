// Credits: Mobile features inspired by Arglax/MVS (MIT).

import Foundation
import SwiftUI

enum AuraKind: String {
    case noHeal = "NO HEAL"
    case taunt = "TAUNT"
    case enrage = "ENRAGE"
    case hot = "HoT"
    case dot = "DoT"
    case buff = "Buff"
    case debuff = "Debuff"

    var color: Color {
        switch self {
        case .noHeal: return .red
        case .taunt, .enrage: return .orange
        case .hot: return .green
        case .dot: return Color(red: 0.90, green: 0.28, blue: 0.30)
        case .buff: return Color(red: 0.91, green: 0.72, blue: 0.19)
        case .debuff: return Color(red: 0.54, green: 0.42, blue: 1.0)
        }
    }

    var priority: Int {
        switch self {
        case .noHeal: return 0
        case .taunt, .enrage: return 1
        case .dot: return 2
        case .debuff: return 3
        case .hot: return 4
        case .buff: return 5
        }
    }
}

struct AuraBadge: Identifiable, Equatable {
    let id: String
    let name: String
    let stacks: Int
    let secondsLeft: Int?
    let kind: AuraKind
    let alertTag: String?
}

enum AuraClassifier {
    static func classify(name: String, isPlus: Bool? = nil) -> (AuraKind, String?) {
        let lower = name.lowercased()
        if lower.contains("decay") || lower.contains("no heal") || lower.contains("heal block")
            || lower.contains("anti-heal") || lower.contains("cauterize") || lower.contains("cauterise") {
            return (.noHeal, "NO HEAL")
        }
        if lower == "focus" || lower.contains("taunt") {
            return (.taunt, "TAUNT")
        }
        if lower.contains("enrage") || lower == "reckless" {
            return (.enrage, "ENRAGE")
        }
        if lower.contains("hot") || lower.contains("regen") || lower.contains("heal") {
            return (.hot, nil)
        }
        if lower.contains("dot") || lower.contains("burn") || lower.contains("bleed") || lower.contains("poison") {
            return (.dot, nil)
        }
        if lower.contains("stun") || lower.contains("petrif") || lower.contains("slow") || lower.contains("weak") {
            return (.debuff, nil)
        }
        if let isPlus {
            return (isPlus ? .buff : .debuff, nil)
        }
        return (.buff, nil)
    }

    static func parse(_ rawList: [[String: Any]], nowMs: Double = Date().timeIntervalSince1970 * 1000.0) -> [AuraBadge] {
        var byName: [String: AuraBadge] = [:]
        for raw in rawList {
            guard let nam = raw["nam"] as? String, !nam.isEmpty else { continue }
            let stacks = max(1, (raw["val"] as? NSNumber)?.intValue ?? Int("\(raw["val"] ?? 1)") ?? 1)
            let durSec = (raw["dur"] as? NSNumber)?.doubleValue ?? Double("\(raw["dur"] ?? 0)") ?? 0
            let tsMs = (raw["ts"] as? NSNumber)?.doubleValue ?? Double("\(raw["ts"] ?? 0)") ?? 0
            var left: Int? = nil
            if durSec > 0 && tsMs > 0 {
                let rem = Int(ceil(((tsMs + durSec * 1000.0) - nowMs) / 1000.0))
                if rem >= 0 && rem <= 300 { left = rem }
            }
            let isPlus = (raw["isNew"] as? Bool) ?? ((raw["c"] as? String) != "debuff")
            let (kind, tag) = classify(name: nam, isPlus: isPlus)
            byName[nam] = AuraBadge(
                id: nam,
                name: nam,
                stacks: stacks,
                secondsLeft: left,
                kind: kind,
                alertTag: tag
            )
        }
        return byName.values.sorted {
            if $0.kind.priority != $1.kind.priority { return $0.kind.priority < $1.kind.priority }
            return $0.name < $1.name
        }
    }
}

struct AuraHudOverlayView: View {
    let playerAuras: [AuraBadge]
    let targetAuras: [AuraBadge]

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            if !playerAuras.isEmpty {
                auraRow(prefix: "YOU", badges: Array(playerAuras.prefix(5)))
            }
            if !targetAuras.isEmpty {
                auraRow(prefix: "TGT", badges: Array(targetAuras.prefix(5)))
            }
        }
        .allowsHitTesting(false)
    }

    private func auraRow(prefix: String, badges: [AuraBadge]) -> some View {
        HStack(spacing: 4) {
            Text(prefix)
                .font(.system(size: 9, weight: .bold, design: .monospaced))
                .foregroundStyle(.white.opacity(0.65))
                .padding(.horizontal, 4)
                .padding(.vertical, 2)
                .background(Color.black.opacity(0.65))
                .clipShape(RoundedRectangle(cornerRadius: 4))

            ForEach(badges) { badge in
                HStack(spacing: 3) {
                    if let tag = badge.alertTag {
                        Text(tag)
                            .font(.system(size: 8, weight: .heavy))
                            .padding(.horizontal, 3)
                            .background(Color.black.opacity(0.45))
                            .clipShape(RoundedRectangle(cornerRadius: 3))
                    }
                    Text(badge.name)
                        .lineLimit(1)
                    if badge.stacks > 1 {
                        Text("x\(badge.stacks)")
                            .fontWeight(.bold)
                    }
                    if let sec = badge.secondsLeft {
                        Text("\(sec)s")
                            .opacity(0.85)
                    }
                }
                .font(.system(size: 9.5, weight: .semibold))
                .foregroundStyle(.white)
                .padding(.horizontal, 6)
                .padding(.vertical, 3)
                .background(badge.kind.color.opacity(0.82))
                .clipShape(Capsule())
            }
        }
    }
}

struct GearLoadout: Codable, Identifiable, Equatable {
    let id: Int
    var name: String
    var className: String = ""
    var armor: String = ""
    var helm: String = ""
    var weapon: String = ""
    var cape: String = ""
    var pet: String = ""

    var isEmpty: Bool {
        className.isEmpty && armor.isEmpty && helm.isEmpty && weapon.isEmpty && cape.isEmpty && pet.isEmpty
    }

    var allPieces: [String] {
        [className, armor, helm, weapon, cape, pet].filter { !$0.isEmpty }
    }
}

final class LoadoutManager: ObservableObject {
    static let slotCount = 5
    @Published var slots: [GearLoadout] = []
    @Published var isEquipping = false

    private unowned let bridge: PlayerBridge
    private let fileURL: URL

    init(bridge: PlayerBridge) {
        self.bridge = bridge
        let fm = FileManager.default
        let dir = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
            .appendingPathComponent("AQMS", isDirectory: true)
        try? fm.createDirectory(at: dir, withIntermediateDirectories: true)
        self.fileURL = dir.appendingPathComponent("loadouts.json")
        load()
    }

    private func load() {
        if let data = try? Data(contentsOf: fileURL),
           let decoded = try? JSONDecoder().decode([GearLoadout].self, from: data),
           decoded.count == Self.slotCount {
            slots = decoded
        } else {
            slots = (0..<Self.slotCount).map { GearLoadout(id: $0, name: "Loadout \($0 + 1)") }
        }
    }

    private func persist() {
        if let data = try? JSONEncoder().encode(slots) {
            try? data.write(to: fileURL, options: .atomic)
        }
    }

    func saveCurrentGear(into slotIndex: Int) {
        guard slotIndex >= 0 && slotIndex < slots.count else { return }
        guard bridge.isLoggedIn else {
            bridge.appendLog("[Loadout] Log into the game before saving a loadout")
            return
        }
        let equipped = bridge.bot.inventoryItems().filter { $0.equipped }
        var updated = slots[slotIndex]
        updated.className = equipped.first(where: { $0.slot == "ar" || $0.slot == "class" })?.name ?? bridge.bot.currentClass
        updated.armor = equipped.first(where: { $0.slot == "co" || $0.slot == "armor" })?.name ?? ""
        updated.helm = equipped.first(where: { $0.slot == "he" || $0.slot == "helm" })?.name ?? ""
        updated.weapon = equipped.first(where: { $0.slot == "weapon" })?.name ?? ""
        updated.cape = equipped.first(where: { $0.slot == "ba" || $0.slot == "cape" })?.name ?? ""
        updated.pet = equipped.first(where: { $0.slot == "pe" || $0.slot == "pet" })?.name ?? ""
        slots[slotIndex] = updated
        persist()
        bridge.appendLog("[Loadout] Saved \(updated.name) (\(updated.allPieces.count) items)")
    }

    func rename(slotIndex: Int, name: String) {
        guard slotIndex >= 0 && slotIndex < slots.count else { return }
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        slots[slotIndex].name = trimmed.isEmpty ? "Loadout \(slotIndex + 1)" : trimmed
        persist()
    }

    func clear(slotIndex: Int) {
        guard slotIndex >= 0 && slotIndex < slots.count else { return }
        slots[slotIndex] = GearLoadout(id: slotIndex, name: "Loadout \(slotIndex + 1)")
        persist()
    }

    func equip(slotIndex: Int) {
        guard slotIndex >= 0 && slotIndex < slots.count, !isEquipping else { return }
        let set = slots[slotIndex]
        guard !set.isEmpty, bridge.isLoggedIn else { return }
        isEquipping = true
        let pieces = set.allPieces
        bridge.appendLog("[Loadout] Equipping \(set.name) (\(pieces.count) items)...")

        for (i, item) in pieces.enumerated() {
            let isLast = (i == pieces.count - 1)
            DispatchQueue.main.asyncAfter(deadline: .now() + Double(i) * 0.8) { [weak self] in
                guard let self else { return }
                let finishIfLast = {
                    if isLast {
                        self.isEquipping = false
                        self.bridge.appendLog("[Loadout] Equipped \(set.name)")
                    }
                }
                if !self.bridge.bot.inventoryContains(item) && self.bridge.bot.bankContains(item) {
                    self.bridge.bot.bankToInventory(item)
                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.45) { [weak self] in
                        self?.bridge.bot.equipItem(item)
                        finishIfLast()
                    }
                } else {
                    self.bridge.bot.equipItem(item)
                    finishIfLast()
                }
            }
        }
    }
}

struct LoadoutsSheetView: View {
    @ObservedObject var manager: LoadoutManager
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            List {
                ForEach(manager.slots) { slot in
                    VStack(alignment: .leading, spacing: 6) {
                        HStack {
                            Text(slot.name)
                                .font(.headline)
                            Spacer()
                            if !slot.isEmpty {
                                Button("Equip") {
                                    manager.equip(slotIndex: slot.id)
                                }
                                .buttonStyle(.borderedProminent)
                                .tint(.green)
                                .disabled(manager.isEquipping)
                            }
                            Button("Save Current") {
                                manager.saveCurrentGear(into: slot.id)
                            }
                            .buttonStyle(.bordered)
                        }
                        if slot.isEmpty {
                            Text("Empty - equip gear in-game then tap Save Current")
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        } else {
                            Text(slot.allPieces.joined(separator: " · "))
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }
                    }
                    .padding(.vertical, 4)
                }
            }
            .navigationTitle("Gear Loadouts")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { dismiss() }
                }
            }
        }
    }
}

struct PinnedQuest: Codable, Identifiable, Equatable {
    let id: Int
    var title: String
}

final class QuestPinManager: ObservableObject {
    @Published var pinned: [PinnedQuest] = []

    private unowned let bridge: PlayerBridge
    private let fileURL: URL

    init(bridge: PlayerBridge) {
        self.bridge = bridge
        let fm = FileManager.default
        let dir = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
            .appendingPathComponent("AQMS", isDirectory: true)
        try? fm.createDirectory(at: dir, withIntermediateDirectories: true)
        self.fileURL = dir.appendingPathComponent("pinned_quests.json")
        load()
    }

    private func load() {
        if let data = try? Data(contentsOf: fileURL),
           let decoded = try? JSONDecoder().decode([PinnedQuest].self, from: data) {
            pinned = decoded
        } else {
            pinned = [
                PinnedQuest(id: 2060, title: "Bone Dust / Undead Essence"),
                PinnedQuest(id: 555, title: "Supplies to Spin The Wheel")
            ]
        }
    }

    private func persist() {
        if let data = try? JSONEncoder().encode(pinned) {
            try? data.write(to: fileURL, options: .atomic)
        }
    }

    func pin(id: Int, title: String = "") {
        guard id > 0 else { return }
        if pinned.contains(where: { $0.id == id }) { return }
        let label = title.trimmingCharacters(in: .whitespacesAndNewlines)
        pinned.append(PinnedQuest(id: id, title: label.isEmpty ? "Quest #\(id)" : label))
        persist()
    }

    func unpin(id: Int) {
        pinned.removeAll { $0.id == id }
        persist()
    }

    func openInGame(_ ids: [Int]) {
        guard !ids.isEmpty, bridge.isLoggedIn else { return }
        bridge.bot.loadQuests(ids)
    }

    func acceptAllPinned() {
        guard bridge.isLoggedIn else { return }
        let ids = pinned.map { $0.id }
        bridge.bot.loadQuests(ids)
        for (i, id) in ids.enumerated() {
            DispatchQueue.main.asyncAfter(deadline: .now() + Double(i) * 0.85 + 0.85) { [weak self] in
                self?.bridge.bot.ensureAccept(id)
            }
        }
        bridge.appendLog("[Quest] Accepting \(ids.count) pinned quests")
    }

    func turnInAllCompletable() {
        guard bridge.isLoggedIn else { return }
        let readyIds = pinned.map(\.id).filter { bridge.bot.canCompleteQuest($0) }
        for (i, id) in readyIds.enumerated() {
            DispatchQueue.main.asyncAfter(deadline: .now() + Double(i) * 0.85) { [weak self] in
                self?.bridge.bot.ensureComplete(id)
            }
        }
        bridge.appendLog("[Quest] Turning in \(readyIds.count) ready quests")
    }
}

struct MobileQuestSheetView: View {
    @ObservedObject var manager: QuestPinManager
    @ObservedObject var bridge: PlayerBridge
    @Environment(\.dismiss) private var dismiss

    @State private var idInput = ""
    @State private var titleInput = ""
    @State private var questStates: [Int: (inProg: Bool, canDone: Bool)] = [:]
    private let refreshTimer = Timer.publish(every: 2.0, on: .main, in: .common).autoconnect()

    private func refreshQuestStates() {
        guard bridge.isLoggedIn else {
            questStates = [:]
            return
        }
        var next: [Int: (inProg: Bool, canDone: Bool)] = [:]
        for q in manager.pinned {
            next[q.id] = (bridge.bot.isQuestInProgress(q.id), bridge.bot.canCompleteQuest(q.id))
        }
        questStates = next
    }

    var body: some View {
        NavigationStack {
            VStack(spacing: 10) {
                HStack(spacing: 8) {
                    TextField("Quest ID", text: $idInput)
                        .textFieldStyle(.roundedBorder)
                        .keyboardType(.numberPad)
                        .frame(width: 95)
                    TextField("Label (optional)", text: $titleInput)
                        .textFieldStyle(.roundedBorder)
                    Button("Pin") {
                        if let qid = Int(idInput) {
                            manager.pin(id: qid, title: titleInput)
                            manager.openInGame([qid])
                            idInput = ""
                            titleInput = ""
                            DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) { refreshQuestStates() }
                        }
                    }
                    .buttonStyle(.borderedProminent)
                }
                .padding(.horizontal)

                HStack(spacing: 8) {
                    Button {
                        manager.acceptAllPinned()
                    } label: {
                        Label("Accept All", systemImage: "checkmark.circle")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(.blue)

                    Button {
                        manager.turnInAllCompletable()
                    } label: {
                        Label("Turn In All", systemImage: "gift.fill")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(.green)
                }
                .padding(.horizontal)

                List {
                    ForEach(manager.pinned) { q in
                        let st = questStates[q.id] ?? (false, false)
                        let inProg = st.inProg
                        let canDone = st.canDone
                        HStack {
                            VStack(alignment: .leading, spacing: 2) {
                                Text("#\(q.id) · \(q.title)")
                                    .font(.subheadline.bold())
                                Text(canDone ? "Ready to turn in!" : (inProg ? "In progress" : "Not accepted"))
                                    .font(.caption2)
                                    .foregroundStyle(canDone ? .green : (inProg ? .cyan : .secondary))
                            }
                            Spacer()
                            Button("Accept") {
                                bridge.bot.ensureAccept(q.id)
                                DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) { refreshQuestStates() }
                            }
                                .buttonStyle(.bordered)
                                .controlSize(.small)
                            Button("Turn In") {
                                bridge.bot.ensureComplete(q.id)
                                DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) { refreshQuestStates() }
                            }
                                .buttonStyle(.borderedProminent)
                                .tint(canDone ? .green : .gray)
                                .controlSize(.small)
                        }
                    }
                    .onDelete { idxSet in
                        for idx in idxSet {
                            manager.unpin(id: manager.pinned[idx].id)
                        }
                    }
                }
            }
            .padding(.top, 8)
            .onAppear { refreshQuestStates() }
            .onReceive(refreshTimer) { _ in refreshQuestStates() }
            .navigationTitle("Mobile Quests")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { dismiss() }
                }
            }
        }
    }
}
