import SwiftUI

struct SkadiPanelView: View {
    @ObservedObject var skadi: SkadiManager
    let mainPlayerName: String
    let onOpenGbotTab: () -> Void

    @State private var newUser = ""
    @State private var newPass = ""
    @State private var showAdvanced = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                AQSection("Squad Setup · \(skadi.slots.count)/\(SkadiManager.maxSlots) Headless") {
                    AQRectSegment(
                        items: SkadiMode.allCases.map { ($0, $0.rawValue) },
                        selection: $skadi.mode
                    )

                    HStack(spacing: 8) {
                        TextField("Username", text: $newUser)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .aqField()
                        SecureField("Password", text: $newPass)
                            .aqField()
                    }
                    HStack(spacing: 8) {
                        TextField("Server", text: $skadi.defaultServer)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .aqField()
                            .onChange(of: skadi.defaultServer) { _ in skadi.persistRoster() }
                        Button {
                            skadi.addSlot(username: newUser, password: newPass)
                            newUser = ""
                            newPass = ""
                        } label: {
                            Text("Add Account")
                                .font(.system(size: 14, weight: .bold))
                                .padding(.horizontal, 14)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.accent)
                        .disabled(newUser.isEmpty || newPass.isEmpty)
                    }
                }

                if skadi.mode == .assistant {
                    AQSection("Assistant") {
                        HStack(spacing: 8) {
                            TextField("Leader Name", text: $skadi.leaderName)
                                .autocorrectionDisabled()
                                .textInputAutocapitalization(.never)
                                .aqField()
                                .onChange(of: skadi.leaderName) { _ in skadi.persistRoster() }
                            if !mainPlayerName.isEmpty {
                                Button {
                                    skadi.leaderName = mainPlayerName
                                } label: {
                                    Text("Use Main")
                                        .font(.system(size: 13.5, weight: .semibold))
                                        .padding(.horizontal, 12)
                                        .frame(minHeight: AQMetrics.fieldHeight)
                                }
                                .aqRectButton(.outline)
                            }
                        }

                        HStack(spacing: 8) {
                            AQRectSegment(
                                items: SkadiAssistStyle.allCases.map { ($0, $0.rawValue) },
                                selection: $skadi.assistStyle
                            )

                            Button {
                                showAdvanced.toggle()
                            } label: {
                                Text(showAdvanced ? "Less" : "Options")
                                    .font(.system(size: 13.5, weight: .semibold))
                                    .padding(.horizontal, 12)
                                    .frame(minHeight: 36)
                            }
                            .aqRectButton(.outline)
                        }

                        if showAdvanced {
                            VStack(alignment: .leading, spacing: 4) {
                                Toggle("Ultra Boss Lock", isOn: $skadi.ultraBossMode)
                                    .font(.system(size: 14.5))
                                    .tint(AQTheme.accent)
                                    .frame(minHeight: AQMetrics.minTap)
                                Toggle("Anti-Counter Pause", isOn: $skadi.antiCounterEnabled)
                                    .font(.system(size: 14.5))
                                    .tint(AQTheme.accent)
                                    .frame(minHeight: AQMetrics.minTap)
                                Stepper("Smart Heal <= \(skadi.healThresholdPercent)%", value: $skadi.healThresholdPercent, in: 20...95, step: 5)
                                    .font(.system(size: 14.5))
                                    .frame(minHeight: AQMetrics.minTap)
                            }
                        }

                        HStack(spacing: 8) {
                            Button {
                                skadi.isRunning ? skadi.stopAll() : skadi.startAssistant()
                            } label: {
                                Text(skadi.isRunning ? "STOP SQUAD" : "START SQUAD")
                                    .font(.system(size: 14, weight: .bold, design: .monospaced))
                                    .frame(maxWidth: .infinity, minHeight: AQMetrics.minTap)
                            }
                            .aqRectButton(skadi.isRunning ? .danger : .positive)
                            .disabled(skadi.slots.isEmpty)

                            Button {
                                skadi.connectAll()
                            } label: {
                                Text("Connect")
                                    .font(.system(size: 14, weight: .semibold))
                                    .padding(.horizontal, 14)
                                    .frame(minHeight: AQMetrics.minTap)
                            }
                            .aqRectButton(.outline)
                            .disabled(skadi.slots.isEmpty)
                        }
                    }
                } else {
                    AQSection("Headless Bot Mode") {
                        Button(action: onOpenGbotTab) {
                            Text("CHOOSE SCRIPT FOR SKADI SQUAD")
                                .font(.system(size: 13.5, weight: .bold, design: .monospaced))
                                .frame(maxWidth: .infinity, minHeight: AQMetrics.minTap)
                        }
                        .aqRectButton(.accent)
                    }
                }

                if !skadi.slots.isEmpty {
                    AQSection("Roster", showDivider: !skadi.logs.isEmpty) {
                        VStack(spacing: 0) {
                            ForEach(skadi.slots) { slot in
                                SkadiSlotRowView(slot: slot, onRoleChange: {
                                    skadi.persistRoster()
                                }, onRemove: {
                                    skadi.removeSlot(slot)
                                })
                                Rectangle().fill(AQTheme.hairline).frame(height: 1)
                            }
                        }
                    }
                }

                if !skadi.logs.isEmpty {
                    AQSection("Recent Activity", showDivider: false) {
                        VStack(alignment: .leading, spacing: 4) {
                            ForEach(Array(skadi.logs.suffix(10).enumerated()), id: \.offset) { _, line in
                                Text(line)
                                    .font(.system(size: 12, design: .monospaced))
                                    .foregroundStyle(AQTheme.labelSecondary)
                                    .lineLimit(2)
                            }
                        }
                    }
                }
            }
            .padding(.bottom, 16)
        }
    }
}

private struct SkadiSlotRowView: View {
    @ObservedObject var slot: SkadiSlotSession
    let onRoleChange: () -> Void
    let onRemove: () -> Void

    var body: some View {
        HStack(spacing: 8) {
            Rectangle()
                .fill(slot.isConnected ? AQTheme.positive : (slot.isConnecting ? AQTheme.accent : Color.white.opacity(0.25)))
                .frame(width: 4, height: 34)

            VStack(alignment: .leading, spacing: 2) {
                Text(slot.username)
                    .font(.system(size: 14.5, weight: .semibold))
                    .foregroundStyle(AQTheme.labelPrimary)
                    .lineLimit(1)
                Text(slot.isConnected
                     ? "\(slot.mapName) (\(slot.cell)) · \(slot.health)/\(slot.maxHealth) HP"
                     : slot.statusText)
                    .font(.system(size: 12, design: .monospaced))
                    .foregroundStyle(AQTheme.labelSecondary)
                    .lineLimit(1)
            }
            .frame(maxWidth: .infinity, alignment: .leading)

            Menu {
                ForEach(SkadiRole.allCases) { role in
                    Button(role.rawValue) {
                        slot.role = role
                        onRoleChange()
                    }
                }
            } label: {
                Text(slot.role.rawValue)
                    .font(.system(size: 12.5, weight: .semibold, design: .monospaced))
                    .foregroundStyle(AQTheme.labelPrimary)
                    .padding(.horizontal, 10)
                    .frame(minHeight: 38)
                    .background(AQTheme.controlBg)
                    .overlay(Rectangle().stroke(AQTheme.border, lineWidth: 1))
            }

            Button {
                if slot.isConnected {
                    slot.disconnect()
                } else {
                    Task { await slot.connect() }
                }
            } label: {
                Image(systemName: slot.isConnected ? "wifi.slash" : "wifi")
                    .font(.system(size: 14, weight: .semibold))
                    .frame(width: 40, height: 38)
            }
            .aqRectButton(.outline)

            Button(action: onRemove) {
                Image(systemName: "trash")
                    .font(.system(size: 14, weight: .semibold))
                    .frame(width: 40, height: 38)
            }
            .aqRectButton(.danger)
        }
        .padding(.vertical, 6)
        .frame(minHeight: AQMetrics.rowMinHeight)
    }
}

struct GbotPanelView: View {
    @ObservedObject var gbot: GbotManager
    let onImport: () -> Void

    @State private var searchText = ""
    @State private var selectedCategory = "All"

    private var categories: [String] {
        var cats = Set<String>()
        for f in gbot.files { cats.insert(f.category) }
        return ["All"] + cats.sorted()
    }

    private var matchingFiles: [GbotFileEntry] {
        let q = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        return gbot.files.filter { f in
            if selectedCategory != "All" && f.category != selectedCategory { return false }
            if q.isEmpty { return true }
            return f.name.localizedCaseInsensitiveContains(q) || f.category.localizedCaseInsensitiveContains(q)
        }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                AQSearchField(placeholder: "Search \(gbot.files.count) .gbot scripts", text: $searchText)

                Button(action: onImport) {
                    Image(systemName: "folder.badge.plus")
                        .font(.system(size: 15, weight: .semibold))
                        .frame(width: AQMetrics.minTap, height: AQMetrics.fieldHeight)
                }
                .aqRectButton(.outline)
            }

            AQCategoryTabBar(categories: categories, selection: $selectedCategory)

            if gbot.isRunning {
                AQRunningBanner(name: gbot.activeName) { gbot.stop() }
            }

            Rectangle().fill(AQTheme.hairline).frame(height: 1)

            ScrollView {
                let allMatches = matchingFiles
                let shown = Array(allMatches.prefix(100))
                LazyVStack(alignment: .leading, spacing: 0) {
                    ForEach(shown) { entry in
                        let isActive = gbot.isRunning && gbot.activeName == entry.name
                        VStack(spacing: 0) {
                            HStack(spacing: 10) {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(entry.name)
                                        .font(.system(size: 14.5, weight: .medium))
                                        .foregroundStyle(isActive ? AQTheme.positive : AQTheme.labelPrimary)
                                        .lineLimit(1)
                                    Text("\(entry.category) · \(entry.commandCount) cmds")
                                        .font(.system(size: 12, design: .monospaced))
                                        .foregroundStyle(AQTheme.labelSecondary)
                                        .lineLimit(1)
                                }
                                .frame(maxWidth: .infinity, alignment: .leading)

                                Button {
                                    if isActive {
                                        gbot.stop()
                                    } else {
                                        gbot.run(entry: entry)
                                    }
                                } label: {
                                    Image(systemName: isActive ? "stop.fill" : "play.fill")
                                        .font(.system(size: 14, weight: .bold))
                                        .frame(width: AQMetrics.minTap, height: AQMetrics.minTap)
                                }
                                .aqRectButton(isActive ? .danger : .positive)
                                .fixedSize()
                            }
                            .padding(.vertical, 6)
                            .frame(minHeight: AQMetrics.rowMinHeight)
                            Rectangle().fill(AQTheme.hairline).frame(height: 1)
                        }
                    }
                    if allMatches.count > shown.count {
                        Text("Showing \(shown.count) of \(allMatches.count) scripts · type to narrow search")
                            .font(.system(size: 11.5, design: .monospaced))
                            .foregroundStyle(AQTheme.labelSecondary)
                            .padding(.vertical, 10)
                    }
                }
                .padding(.bottom, 12)
            }
        }
    }
}
