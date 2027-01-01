// © 2026 Wstratos & Nguyen Gia Bao. All rights reserved.
// SKADI Assistant iOS — Multi-Slot Squad Manager, Assistant Engine & Ultra Boss Mode

import Foundation

enum SkadiMode: String, CaseIterable, Identifiable {
    case assistant = "Assistant"
    case gbot = "Bot (.gbot)"
    var id: String { rawValue }
}

enum SkadiAssistStyle: String, CaseIterable, Identifiable {
    case follow = "Follow"
    case leech = "Leech"
    var id: String { rawValue }
}

final class SkadiManager: ObservableObject {
    static let maxSlots = 7

    @Published var slots: [SkadiSlotSession] = []
    @Published var mode: SkadiMode = .assistant
    @Published var assistStyle: SkadiAssistStyle = .follow
    @Published var leaderName: String = ""
    @Published var defaultServer: String = "Yorumi"
    @Published var healThresholdPercent: Int = 65
    @Published var antiCounterEnabled: Bool = true
    @Published var ultraBossMode: Bool = false
    @Published var isRunning: Bool = false
    @Published var logs: [String] = []

    private var assistTimer: Timer?
    private var lastGotoBySlot: [UUID: Date] = [:]
    private var lastReconnectBySlot: [UUID: Date] = [:]

    private struct SavedSlot: Codable {
        let username: String
        let server: String
        let role: String
    }

    private static let rosterKey = "skadi.savedRoster.v1"
    private static let leaderKey = "skadi.leaderName"
    private static let serverKey = "skadi.defaultServer"

    init() {
        self.leaderName = UserDefaults.standard.string(forKey: Self.leaderKey) ?? ""
        self.defaultServer = UserDefaults.standard.string(forKey: Self.serverKey) ?? "Yorumi"
        loadRoster()
    }

    deinit {
        stopAll()
    }

    private func passwordAccountKey(_ username: String) -> String {
        "skadi.\(username.lowercased())"
    }

    func persistRoster() {
        UserDefaults.standard.set(leaderName, forKey: Self.leaderKey)
        UserDefaults.standard.set(defaultServer, forKey: Self.serverKey)
        let saved = slots.map { SavedSlot(username: $0.username, server: $0.serverName, role: $0.role.rawValue) }
        if let data = try? JSONEncoder().encode(saved) {
            UserDefaults.standard.set(data, forKey: Self.rosterKey)
        }
    }

    private func loadRoster() {
        guard let data = UserDefaults.standard.data(forKey: Self.rosterKey),
              let saved = try? JSONDecoder().decode([SavedSlot].self, from: data) else { return }
        for item in saved.prefix(Self.maxSlots) {
            let key = passwordAccountKey(item.username)
            let pass = KeychainHelper.load(account: key)
                ?? UserDefaults.standard.string(forKey: "skadi.pass.\(item.username.lowercased())")
                ?? ""
            guard !pass.isEmpty else { continue }
            let slot = SkadiSlotSession(username: item.username, password: pass, serverName: item.server)
            if let r = SkadiRole(rawValue: item.role) { slot.role = r }
            slot.onLog = { [weak self] line in
                DispatchQueue.main.async { self?.appendLog(line) }
            }
            slots.append(slot)
        }
    }

    func addSlot(username: String, password: String, server: String? = nil) {
        let user = username.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !user.isEmpty, !password.isEmpty else { return }
        guard slots.count < Self.maxSlots else {
            appendLog("[SKADI] Reached max limit of \(Self.maxSlots) accounts")
            return
        }
        if slots.contains(where: { $0.username.caseInsensitiveCompare(user) == .orderedSame }) {
            appendLog("[SKADI] Account \(user) is already in roster")
            return
        }
        let srv = (server?.isEmpty == false) ? server! : defaultServer
        let key = passwordAccountKey(user)
        if KeychainHelper.save(password: password, account: key) {
            UserDefaults.standard.removeObject(forKey: "skadi.pass.\(user.lowercased())")
        } else {
            UserDefaults.standard.set(password, forKey: "skadi.pass.\(user.lowercased())")
        }
        let slot = SkadiSlotSession(username: user, password: password, serverName: srv)
        slot.onLog = { [weak self] line in
            DispatchQueue.main.async { self?.appendLog(line) }
        }
        slots.append(slot)
        persistRoster()
        appendLog("[SKADI] + Added \(user) (\(srv))")
    }

    func removeSlot(_ slot: SkadiSlotSession) {
        slot.disconnect()
        slots.removeAll { $0.id == slot.id }
        KeychainHelper.delete(account: passwordAccountKey(slot.username))
        UserDefaults.standard.removeObject(forKey: "skadi.pass.\(slot.username.lowercased())")
        persistRoster()
        appendLog("[SKADI] Removed \(slot.username)")
    }

    func connectAll() {
        for slot in slots where !slot.isConnected && !slot.isConnecting {
            Task { await slot.connect() }
        }
    }

    func disconnectAll() {
        stopAll()
        for slot in slots {
            slot.disconnect()
        }
    }

    func startAssistant() {
        guard mode == .assistant else { return }
        stopAssistantLoop()
        isRunning = true
        connectAll()
        appendLog("[SKADI] Assistant ON (\(assistStyle.rawValue), Leader: \(leaderName.isEmpty ? "none" : leaderName), Ultra: \(ultraBossMode))")

        assistTimer = Timer.scheduledTimer(withTimeInterval: 0.6, repeats: true) { [weak self] _ in
            self?.tickAssistant()
        }
    }

    func stopAll() {
        stopAssistantLoop()
        isRunning = false
        appendLog("[SKADI] Stopped.")
    }

    private func stopAssistantLoop() {
        assistTimer?.invalidate()
        assistTimer = nil
    }

    private func tickAssistant() {
        let leader = leaderName.trimmingCharacters(in: .whitespacesAndNewlines)

        for slot in slots {
            // Auto-reconnect dropped squad slots while Assistant is active (20s backoff)
            if !slot.isConnected {
                if !slot.isConnecting {
                    let last = lastReconnectBySlot[slot.id] ?? .distantPast
                    if Date().timeIntervalSince(last) >= 20.0 {
                        lastReconnectBySlot[slot.id] = Date()
                        Task { await slot.connect() }
                    }
                }
                continue
            }

            // Auto-respawn if dead (10.5s cooldown enforced inside respawn())
            if !slot.alive {
                slot.respawn()
                continue
            }

            // Anti-Counter pause (matches SKADI v2.3+ safety)
            if antiCounterEnabled && slot.isCounterPaused() {
                slot.cancelTarget()
                continue
            }

            // Smart Heal check (never double-fires gar on the same tick)
            if slot.maxHealth > 0 {
                let hpPct = (slot.health * 100) / slot.maxHealth
                if hpPct <= healThresholdPercent && slot.role != .dps {
                    if slot.useSkillOnSelf(index: 2) {
                        continue
                    }
                }
            }

            // Leader sync (skipped when Ultra Boss preset locks movement)
            if !leader.isEmpty && !ultraBossMode {
                if let loc = slot.playerLocation(leader) {
                    if loc.cell.caseInsensitiveCompare(slot.cell) != .orderedSame {
                        slot.jump(cell: loc.cell, pad: loc.pad)
                        continue
                    }
                } else {
                    let last = lastGotoBySlot[slot.id] ?? .distantPast
                    if Date().timeIntervalSince(last) >= 6.0 {
                        lastGotoBySlot[slot.id] = Date()
                        slot.gotoPlayer(leader)
                        continue
                    }
                }
            }

            // Combat / Support based on AssistStyle & Role
            if assistStyle == .leech || slot.role == .leech {
                continue
            }

            let mons = slot.availableMonsters().filter { $0.alive }
            guard let target = (ultraBossMode
                ? mons.max(by: { $0.maxHP < $1.maxHP })
                : mons.first) else {
                continue
            }

            // Single gar packet per tick (no aa + skill double-spam)
            let rotation: [Int]
            switch slot.role {
            case .heal: rotation = [2, 3, 1, 4, 0]
            case .dps: rotation = [1, 3, 4, 2, 0]
            case .auto, .leech: rotation = [1, 2, 3, 4, 0]
            }
            if !slot.inCombat {
                _ = slot.attack(id: target.mapID)
            } else {
                slot.useSkillRotation(rotation)
            }
        }
    }

    func appendLog(_ line: String) {
        let work = { [weak self] in
            guard let self else { return }
            self.logs.append(line)
            if self.logs.count > 160 {
                self.logs.removeFirst(self.logs.count - 160)
            }
        }
        if Thread.isMainThread {
            work()
        } else {
            DispatchQueue.main.async(execute: work)
        }
    }
}
