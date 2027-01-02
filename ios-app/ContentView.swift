import SwiftUI
import UniformTypeIdentifiers

private enum MenuTab: Int, CaseIterable, Identifiable {
    case bot = 0
    case scripts = 1
    case tools = 2
    case skadi = 3
    case options = 4
    case logs = 5

    var id: Int { rawValue }
    var title: String {
        switch self {
        case .bot: return "Bot"
        case .scripts: return "Scripts"
        case .tools: return "Tools"
        case .skadi: return "SKADI"
        case .options: return "Config"
        case .logs: return "Logs"
        }
    }
    var icon: String {
        switch self {
        case .bot: return "bolt"
        case .scripts: return "doc.text"
        case .tools: return "wrench"
        case .skadi: return "shield"
        case .options: return "slider.horizontal.3"
        case .logs: return "terminal"
        }
    }
}

struct ContentView: View {
    @StateObject private var bridge = PlayerBridge()
    @State private var showPanel = false
    @State private var selectedTab: MenuTab = .bot
    @State private var scriptSubTab: Int = 0
    @State private var mapInput = "battleon"
    @State private var questIdInput = ""
    @State private var burnInOffset = CGSize.zero
    @State private var nowDate = Date()

    @State private var editingScript: AQMSScript?
    @State private var editorCode = ""
    @State private var showGbotImporter = false
    @State private var showLoadoutsSheet = false
    @State private var showQuestSheet = false
    @AppStorage("aqms.menu.edgeLeft") private var menuOnLeftEdge = false
    @AppStorage("aqms.menu.yFrac") private var menuYFraction: Double = 0.14
    @State private var menuDragOffset = CGSize.zero
    @State private var isDraggingMenu = false

    private let driftTimer = Timer.publish(every: 30, on: .main, in: .common).autoconnect()
    private let clockTimer = Timer.publish(every: 1, on: .main, in: .common).autoconnect()

    var body: some View {
        GeometryReader { geo in
            let safeTop = max(geo.safeAreaInsets.top, 8)
            let safeTrailing = max(geo.safeAreaInsets.trailing, 10)
            let safeLeading = max(geo.safeAreaInsets.leading, 12)
            let safeBottom = max(geo.safeAreaInsets.bottom, 8)
            let drawerWidth: CGFloat = {
                if geo.size.width >= 1000 {
                    return min(geo.size.width * 0.54, 600)
                } else {
                    return min(max(geo.size.width * 0.76, 460), geo.size.width - max(safeLeading, 44))
                }
            }()

            ZStack {
                Color.black.ignoresSafeArea()

                MetalPlayerView(bridge: bridge)
                    .ignoresSafeArea()

                if !bridge.isHeadless && !bridge.isLoaded {
                    VStack {
                        HStack {
                            Text(bridge.lastStatus)
                                .font(.system(size: 12, design: .monospaced))
                                .foregroundStyle(.white.opacity(0.88))
                                .padding(.horizontal, 10)
                                .padding(.vertical, 6)
                                .background(Color.black.opacity(0.78))
                                .overlay(Rectangle().stroke(AQTheme.border, lineWidth: 1))
                            Spacer()
                        }
                        .padding(.top, safeTop)
                        .padding(.leading, safeLeading)
                        Spacer()
                    }
                    .allowsHitTesting(false)
                }

                if !bridge.isHeadless && bridge.isLoggedIn && bridge.showAuraHud && (!bridge.playerAuras.isEmpty || !bridge.targetAuras.isEmpty) {
                    VStack {
                        HStack {
                            AuraHudOverlayView(
                                playerAuras: bridge.playerAuras,
                                targetAuras: bridge.targetAuras
                            )
                            Spacer()
                        }
                        .padding(.top, safeTop)
                        .padding(.leading, safeLeading)
                        Spacer()
                    }
                    .allowsHitTesting(false)
                }

                if !bridge.isHeadless && !showPanel {
                    GeometryReader { fullGeo in
                        let fullW = max(fullGeo.size.width, 1)
                        let fullH = max(fullGeo.size.height, 1)
                        let handleW: CGFloat = 44
                        let handleH: CGFloat = 52
                        let edgeMargin: CGFloat = 4
                        let minY = max(safeTop, 10) + handleH / 2
                        let maxY = max(minY, fullH - max(safeBottom, 10) - handleH / 2)
                        let baseX: CGFloat = menuOnLeftEdge
                            ? (handleW / 2 + edgeMargin)
                            : (fullW - handleW / 2 - edgeMargin)
                        let baseY = min(max(CGFloat(menuYFraction) * fullH, minY), maxY)
                        let liveX = min(max(baseX + menuDragOffset.width, handleW / 2 + edgeMargin), fullW - handleW / 2 - edgeMargin)
                        let liveY = min(max(baseY + menuDragOffset.height, minY), maxY)

                        Button {
                            guard !isDraggingMenu else { return }
                            bridge.dismissKeyboard()
                            withAnimation(.easeOut(duration: 0.16)) {
                                showPanel = true
                            }
                        } label: {
                            HStack(spacing: 0) {
                                if !menuOnLeftEdge {
                                    Rectangle()
                                        .fill(statusColor)
                                        .frame(width: 3, height: handleH)
                                }
                                VStack(spacing: 3) {
                                    Image(systemName: "line.3.horizontal")
                                        .font(.system(size: 15, weight: .semibold))
                                        .foregroundStyle(AQTheme.labelPrimary)
                                    Text("MENU")
                                        .font(.system(size: 8.5, weight: .bold, design: .monospaced))
                                        .foregroundStyle(AQTheme.labelSecondary)
                                }
                                .frame(width: handleW - 3, height: handleH)
                                if menuOnLeftEdge {
                                    Rectangle()
                                        .fill(statusColor)
                                        .frame(width: 3, height: handleH)
                                }
                            }
                            .background(AQTheme.panelBg.opacity(isDraggingMenu ? 0.98 : 0.88))
                            .overlay(Rectangle().stroke(isDraggingMenu ? AQTheme.accent : AQTheme.border, lineWidth: 1))
                            .contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                        .position(x: liveX, y: liveY)
                        .simultaneousGesture(
                            DragGesture(minimumDistance: 8, coordinateSpace: .named("aqmsFullOverlay"))
                                .onChanged { value in
                                    isDraggingMenu = true
                                    menuDragOffset = value.translation
                                }
                                .onEnded { value in
                                    let endX = baseX + value.translation.width
                                    let endY = min(max(baseY + value.translation.height, minY), maxY)
                                    withAnimation(.spring(response: 0.24, dampingFraction: 0.84)) {
                                        menuOnLeftEdge = endX < fullW * 0.5
                                        menuYFraction = Double(endY / fullH)
                                        menuDragOffset = .zero
                                    }
                                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.05) {
                                        isDraggingMenu = false
                                    }
                                }
                        )
                    }
                    .coordinateSpace(name: "aqmsFullOverlay")
                    .ignoresSafeArea()
                }

                if showPanel && !bridge.isHeadless {
                    HStack(spacing: 0) {
                        Color.black.opacity(0.42)
                            .contentShape(Rectangle())
                            .onTapGesture {
                                withAnimation(.easeOut(duration: 0.15)) {
                                    showPanel = false
                                }
                            }
                        sidePanel(drawerWidth: drawerWidth, safeTop: safeTop, safeTrailing: safeTrailing, safeBottom: safeBottom)
                            .frame(width: drawerWidth, height: geo.size.height)
                            .clipped()
                            .background(AQTheme.panelBg)
                            .overlay(
                                Rectangle()
                                    .fill(AQTheme.border)
                                    .frame(width: 1),
                                alignment: .leading
                            )
                            .transition(.move(edge: .trailing))
                    }
                    .frame(width: geo.size.width, height: geo.size.height)
                }

                if bridge.isHeadless {
                    oledAfkOverlay
                }
            }
        }
        .preferredColorScheme(.dark)
        .sheet(item: $editingScript) { script in
            NavigationStack {
                TextEditor(text: $editorCode)
                    .font(.system(size: 14, design: .monospaced))
                    .autocorrectionDisabled()
                    .textInputAutocapitalization(.never)
                    .navigationTitle(script.name)
                    .navigationBarTitleDisplayMode(.inline)
                    .toolbar {
                        ToolbarItem(placement: .cancellationAction) {
                            Button("Close") { editingScript = nil }
                        }
                        ToolbarItem(placement: .confirmationAction) {
                            Button("Save") {
                                bridge.scriptEngine.saveSource(editorCode, filename: script.id)
                                editingScript = nil
                            }
                        }
                    }
            }
        }
        .sheet(isPresented: $showLoadoutsSheet) {
            LoadoutsSheetView(manager: bridge.loadoutManager)
        }
        .sheet(isPresented: $showQuestSheet) {
            MobileQuestSheetView(manager: bridge.questPinManager, bridge: bridge)
        }
        .fileImporter(
            isPresented: $showGbotImporter,
            allowedContentTypes: [UTType.json, UTType.data],
            allowsMultipleSelection: false
        ) { result in
            if case .success(let urls) = result, let first = urls.first {
                bridge.gbotManager.importGbot(from: first)
            }
        }
        .onChange(of: showPanel) { isOpen in
            if !isOpen {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.08) {
                    bridge.restoreMacFirstResponder()
                }
            }
        }
        .onReceive(driftTimer) { _ in
            guard bridge.isHeadless else { return }
            withAnimation(.easeInOut(duration: 1.0)) {
                burnInOffset = CGSize(
                    width: CGFloat.random(in: -38...38),
                    height: CGFloat.random(in: -24...24)
                )
            }
        }
        .onReceive(clockTimer) { t in
            if bridge.isHeadless {
                nowDate = t
            }
        }
    }

    private var statusColor: Color {
        if bridge.scriptEngine.isRunning || bridge.gbotManager.isRunning || bridge.isAutoAttacking { return AQTheme.positive }
        if bridge.isLoggedIn { return AQTheme.accent }
        return Color.white.opacity(0.45)
    }

    private func sidePanel(drawerWidth: CGFloat, safeTop: CGFloat, safeTrailing: CGFloat, safeBottom: CGFloat) -> some View {
        let contentWidth = max(240, drawerWidth - AQMetrics.railWidth)
        return HStack(spacing: 0) {

            VStack(spacing: 0) {
                ScrollView(showsIndicators: false) {
                    VStack(spacing: 0) {
                        ForEach(MenuTab.allCases) { tab in
                            let active = (selectedTab == tab)
                            Button {
                                selectedTab = tab
                            } label: {
                                HStack(spacing: 0) {
                                    Rectangle()
                                        .fill(active ? AQTheme.accent : Color.clear)
                                        .frame(width: 3, height: 52)
                                    VStack(spacing: 4) {
                                        Image(systemName: tab.icon)
                                            .font(.system(size: 16, weight: active ? .semibold : .regular))
                                        Text(tab.title.uppercased())
                                            .font(.system(size: 9.5, weight: active ? .bold : .medium, design: .monospaced))
                                            .lineLimit(1)
                                    }
                                    .frame(maxWidth: .infinity, minHeight: 52)
                                }
                                .background(active ? Color.white.opacity(0.06) : Color.clear)
                                .foregroundStyle(active ? AQTheme.accent : AQTheme.labelSecondary)
                                .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.top, safeTop)
                }

                Spacer(minLength: 4)
            }
            .padding(.bottom, safeBottom)
            .frame(width: AQMetrics.railWidth)
            .background(AQTheme.railBg)
            .overlay(
                Rectangle()
                    .fill(AQTheme.hairline)
                    .frame(width: 1),
                alignment: .trailing
            )

            VStack(alignment: .leading, spacing: 12) {
                HStack(alignment: .center, spacing: 8) {
                    VStack(alignment: .leading, spacing: 3) {
                        Text(selectedTab.title.uppercased())
                            .font(.system(size: 16, weight: .bold, design: .monospaced))
                            .tracking(0.8)
                            .foregroundStyle(AQTheme.labelPrimary)
                        HStack(spacing: 6) {
                            Rectangle()
                                .fill(statusColor)
                                .frame(width: 6, height: 6)
                            Text("\(bridge.measuredFps) FPS · \(Int(bridge.ramMB)) MB · \(bridge.batteryPercent)%")
                                .font(.system(size: 11.5, design: .monospaced))
                                .foregroundStyle(AQTheme.labelSecondary)
                                .lineLimit(1)
                        }
                    }
                    Spacer()
                    Button {
                        showPanel = false
                        bridge.setHeadless(true)
                    } label: {
                        Image(systemName: "moon.fill")
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundStyle(AQTheme.accent)
                            .frame(width: 40, height: 40)
                    }
                    .aqRectButton(.outline)
                    .accessibilityLabel("OLED AFK Mode")

                    Button {
                        withAnimation(.easeOut(duration: 0.15)) {
                            showPanel = false
                        }
                    } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 14, weight: .bold))
                            .frame(width: 40, height: 40)
                    }
                    .aqRectButton(.outline)
                }
                .padding(.top, safeTop)

                Rectangle().fill(AQTheme.hairline).frame(height: 1)

                Group {
                    switch selectedTab {
                    case .bot: botTabView
                    case .scripts:
                        VStack(spacing: 10) {
                            HStack(spacing: 8) {
                                AQRectSegment(
                                    items: [
                                        (0, ".gbot (\(bridge.gbotManager.files.count))"),
                                        (1, "JS (\(bridge.scriptEngine.scripts.count))")
                                    ],
                                    selection: $scriptSubTab
                                )
                                .frame(maxWidth: .infinity)

                                AQRectSegment(
                                    items: [
                                        (GbotTargetMode.visual, "Visual"),
                                        (GbotTargetMode.skadiSquad, "SKADI")
                                    ],
                                    selection: Binding<GbotTargetMode>(
                                        get: { scriptSubTab == 0 ? bridge.gbotManager.targetMode : bridge.scriptEngine.targetMode },
                                        set: { mode in
                                            if scriptSubTab == 0 {
                                                bridge.gbotManager.targetMode = mode
                                            } else {
                                                bridge.scriptEngine.targetMode = mode
                                            }
                                        }
                                    )
                                )
                                .frame(width: 128)
                            }

                            if scriptSubTab == 0 {
                                GbotPanelView(
                                    gbot: bridge.gbotManager,
                                    onImport: { showGbotImporter = true }
                                )
                            } else {
                                scriptsTabView
                            }
                        }
                    case .tools:
                        BotToolsPanelView(
                            bridge: bridge,
                            onOpenLoadouts: { showLoadoutsSheet = true },
                            onOpenQuests: { showQuestSheet = true }
                        )
                    case .skadi:
                        SkadiPanelView(
                            skadi: bridge.skadiManager,
                            mainPlayerName: bridge.playerName,
                            onOpenGbotTab: {
                                scriptSubTab = 0
                                selectedTab = .scripts
                            }
                        )
                    case .options: optionsTabView
                    case .logs: logTabView
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
            }
            .padding(.leading, 14)
            .padding(.trailing, max(safeTrailing, 14))
            .padding(.bottom, safeBottom)
            .frame(width: contentWidth, alignment: .topLeading)
            .clipped()
        }
        .frame(width: drawerWidth, alignment: .leading)
        .foregroundStyle(AQTheme.labelPrimary)
    }

    private var botTabView: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                if !bridge.isLoggedIn {
                    AQSection("Quick Sign-In") {
                        TextField("Username", text: $bridge.savedUsername)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .aqField()
                        SecureField("Password (Keychain)", text: $bridge.savedPassword)
                            .aqField()
                        TextField("Server (e.g. Yorumi, Artix)", text: $bridge.savedServer)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .aqField()
                        Button {
                            bridge.loginAndConnect()
                        } label: {
                            HStack(spacing: 8) {
                                if bridge.isLoggingIn { ProgressView().controlSize(.small) }
                                Text(bridge.isLoggingIn ? "CONNECTING..." : "SIGN IN & JOIN")
                                    .font(.system(size: 14, weight: .bold, design: .monospaced))
                            }
                            .frame(maxWidth: .infinity, minHeight: AQMetrics.minTap)
                        }
                        .aqRectButton(.accent)
                        .disabled(bridge.isLoggingIn || !bridge.isLoaded)
                    }
                } else {
                    AQSection("Character") {
                        HStack {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(bridge.displayPlayerName)
                                    .font(.system(size: 16, weight: .semibold))
                                Text("\(bridge.mapName) · \(bridge.playerCell)")
                                    .font(.system(size: 12.5, design: .monospaced))
                                    .foregroundStyle(AQTheme.labelSecondary)
                            }
                            Spacer()
                            Button {
                                bridge.logoutUser()
                            } label: {
                                Text("LOGOUT")
                                    .font(.system(size: 12.5, weight: .bold, design: .monospaced))
                                    .padding(.horizontal, 12)
                                    .frame(minHeight: 36)
                            }
                            .aqRectButton(.danger)
                        }
                        HStack(spacing: 14) {
                            statBar(label: "HP", value: bridge.playerHP, max: bridge.playerMaxHP, color: AQTheme.positive)
                            statBar(label: "MP", value: bridge.playerMP, max: bridge.playerMaxMP, color: AQTheme.accent)
                        }
                    }
                }

                AQSection("Auto-Hunt") {
                    TextField("Target monster (* for any)", text: $bridge.autoTargetMonster)
                        .autocorrectionDisabled()
                        .aqField()

                    HStack {
                        Text("Skill Preset")
                            .font(.system(size: 14.5))
                        Spacer()
                        Picker("Skill Preset", selection: $bridge.skillPreset) {
                            ForEach(SkillRotationPreset.allCases) { p in
                                Text(p.rawValue).tag(p)
                            }
                        }
                        .labelsHidden()
                        .pickerStyle(.menu)
                        .tint(AQTheme.accent)
                    }
                    .frame(minHeight: AQMetrics.minTap)

                    if bridge.skillPreset == .custom {
                        TextField("Order (e.g. 2,3,4,5)", text: $bridge.customSkillOrder)
                            .aqField()
                    }

                    Stepper("Auto-Rest below \(bridge.autoRestHpPercent)% HP", value: $bridge.autoRestHpPercent, in: 0...85, step: 5)
                        .font(.system(size: 14.5))
                        .frame(minHeight: AQMetrics.minTap)

                    Button {
                        bridge.setAutoAttack(!bridge.isAutoAttacking)
                    } label: {
                        Text(bridge.isAutoAttacking ? "STOP AUTO-HUNT" : "START AUTO-HUNT")
                            .font(.system(size: 14, weight: .bold, design: .monospaced))
                            .frame(maxWidth: .infinity, minHeight: AQMetrics.minTap)
                    }
                    .aqRectButton(bridge.isAutoAttacking ? .danger : .positive)
                }

                AQSection("Quick Controls", showDivider: false) {
                    HStack(spacing: 8) {
                        TextField("Map (e.g. battleon)", text: $mapInput)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .aqField()
                        Button {
                            bridge.bot.join(mapInput)
                        } label: {
                            Text("Join")
                                .font(.system(size: 14, weight: .bold))
                                .padding(.horizontal, 16)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.accent)
                    }

                    HStack(spacing: 8) {
                        TextField("Quest ID", text: $questIdInput)
                            .keyboardType(.numberPad)
                            .aqField()
                        Button {
                            if let qid = Int(questIdInput) { bridge.bot.ensureAccept(qid) }
                        } label: {
                            Text("Accept")
                                .font(.system(size: 13.5, weight: .semibold))
                                .padding(.horizontal, 12)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.outline)
                        Button {
                            if let qid = Int(questIdInput) { bridge.bot.ensureComplete(qid) }
                        } label: {
                            Text("Turn In")
                                .font(.system(size: 13.5, weight: .semibold))
                                .padding(.horizontal, 12)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.outline)
                    }

                    HStack(spacing: 6) {
                        quickActionButton("Bank") { bridge.bot.openBank() }
                        quickActionButton("Rest") { bridge.bot.rest() }
                        quickActionButton("Magnet") { bridge.bot.applyMagnetize() }
                        quickActionButton("Loadouts") { showLoadoutsSheet = true }
                    }
                }
            }
            .padding(.bottom, 16)
        }
    }

    private func quickActionButton(_ title: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 13, weight: .semibold))
                .frame(maxWidth: .infinity, minHeight: 40)
        }
        .aqRectButton(.outline)
    }

    private func statBar(label: String, value: Int, max: Int, color: Color) -> some View {
        let ratio = max > 0 ? Swift.min(1.0, Swift.max(0.0, Double(value) / Double(max))) : 0.0
        return VStack(alignment: .leading, spacing: 4) {
            HStack {
                Text(label).font(.system(size: 11, weight: .bold, design: .monospaced))
                Spacer()
                Text("\(value)/\(max)").font(.system(size: 11, design: .monospaced))
            }
            .foregroundStyle(AQTheme.labelSecondary)
            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    Rectangle().fill(Color.white.opacity(0.10))
                    Rectangle().fill(color).frame(width: geo.size.width * ratio)
                }
            }
            .frame(height: 5)
        }
    }

    private var scriptsTabView: some View {
        ScriptsPanelView(engine: bridge.scriptEngine) { script in
            editorCode = bridge.scriptEngine.loadSource(for: script)
            editingScript = script
        }
    }

    private var optionsTabView: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                AQSection("Graphics") {
                    HStack {
                        Text("Target FPS")
                            .font(.system(size: 14.5))
                        Spacer()
                        AQRectSegment(
                            items: [(60, "60"), (30, "30"), (20, "20")],
                            selection: Binding(
                                get: { Int(bridge.targetFps) },
                                set: { bridge.setFps(Double($0)) }
                            )
                        )
                        .frame(width: 168)
                    }
                    .frame(minHeight: AQMetrics.minTap)

                    HStack {
                        Text("Stage Quality")
                            .font(.system(size: 14.5))
                        Spacer()
                        AQRectSegment(
                            items: [(0, "Low"), (1, "Med"), (2, "High")],
                            selection: Binding(
                                get: { Int(bridge.quality) },
                                set: { bridge.setQuality(Int32($0)) }
                            )
                        )
                        .frame(width: 168)
                    }
                    .frame(minHeight: AQMetrics.minTap)

                    Toggle("60 FPS Smooth Interpolation", isOn: Binding(get: { bridge.interpolationEnabled }, set: { bridge.setInterpolation($0) }))
                        .font(.system(size: 14.5))
                        .tint(AQTheme.accent)
                        .frame(minHeight: AQMetrics.minTap)
                }

                AQSection("Gameplay & Mobile") {
                    Group {
                        Toggle("NoFXAll (Disable Skill FX)", isOn: Binding(get: { bridge.noFxEnabled }, set: { bridge.setNoFX($0) }))
                        Toggle("LagKiller (Hide Map Art)", isOn: Binding(get: { bridge.lagKillerEnabled }, set: { bridge.setLagKiller($0) }))
                        Toggle("Hide Other Players", isOn: Binding(get: { bridge.hidePlayersEnabled }, set: { bridge.setHidePlayers($0) }))
                        Toggle("Skip Cutscenes", isOn: Binding(get: { bridge.skipCutscenesEnabled }, set: { bridge.setSkipCutscenes($0) }))
                        Toggle("Infinite Attack Range", isOn: Binding(get: { bridge.infiniteRangeEnabled }, set: { bridge.setInfiniteRange($0) }))
                        Toggle("Mobile Controls (Joystick & Skills)", isOn: Binding(get: { bridge.mobileControlsEnabled }, set: { bridge.setMobileControls($0) }))
                        if bridge.mobileControlsEnabled {
                            Button {
                                bridge.cycleMobileUISize()
                            } label: {
                                Text("CYCLE MOBILE UI SIZE")
                                    .font(.system(size: 12.5, weight: .bold, design: .monospaced))
                                    .frame(maxWidth: .infinity, minHeight: 38)
                            }
                            .aqRectButton(.outline)
                        }
                        Toggle("Touch-Swipe List Scroll", isOn: $bridge.touchScrollEnabled)
                        Toggle("Live Aura HUD", isOn: $bridge.showAuraHud)
                        Toggle("AFK Auto-Reconnect", isOn: $bridge.autoReconnectEnabled)
                        Toggle("Streamer Mode", isOn: $bridge.streamerModeEnabled)
                    }
                    .font(.system(size: 14.5))
                    .tint(AQTheme.accent)
                    .frame(minHeight: AQMetrics.minTap)
                }

                AQSection("Memory", showDivider: false) {
                    HStack(spacing: 8) {
                        Button {
                            bridge.trimMemory(thorough: true)
                        } label: {
                            Text("TRIM RAM / VRAM")
                                .font(.system(size: 13.5, weight: .bold, design: .monospaced))
                                .frame(maxWidth: .infinity, minHeight: AQMetrics.minTap)
                        }
                        .aqRectButton(.accent)

                        Button {
                            bridge.appendLog("[MemReport] \(bridge.memoryReport())")
                            selectedTab = .logs
                        } label: {
                            Text("Report")
                                .font(.system(size: 14, weight: .semibold))
                                .padding(.horizontal, 16)
                                .frame(minHeight: AQMetrics.minTap)
                        }
                        .aqRectButton(.outline)
                    }
                }
            }
            .padding(.bottom, 16)
        }
    }

    private var logTabView: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text("\(bridge.logs.count) entries")
                    .font(.system(size: 12.5, design: .monospaced))
                    .foregroundStyle(AQTheme.labelSecondary)
                Spacer()
                Button {
                    bridge.logs.removeAll()
                } label: {
                    Text("Clear")
                        .font(.system(size: 13.5, weight: .semibold))
                        .padding(.horizontal, 14)
                        .frame(minHeight: 36)
                }
                .aqRectButton(.outline)
            }
            ScrollView {
                LazyVStack(alignment: .leading, spacing: 4) {
                    ForEach(Array(bridge.logs.suffix(100).enumerated()), id: \.offset) { _, line in
                        Text(line)
                            .font(.system(size: 12, design: .monospaced))
                            .foregroundStyle(AQTheme.labelPrimary.opacity(0.80))
                            .frame(maxWidth: .infinity, alignment: .leading)
                    }
                }
                .padding(.vertical, 6)
            }
        }
    }

    private var afkDurationString: String {
        guard let start = bridge.afkStartTime else { return "00:00" }
        let sec = max(0, Int(nowDate.timeIntervalSince(start)))
        let h = sec / 3600
        let m = (sec % 3600) / 60
        let s = sec % 60
        return h > 0 ? String(format: "%02d:%02d:%02d", h, m, s) : String(format: "%02d:%02d", m, s)
    }

    private var oledAfkOverlay: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            VStack(spacing: 10) {
                Text("AQMS AFK · \(Int(bridge.targetFps)) FPS · \(afkDurationString)")
                    .font(.system(size: 15, weight: .semibold, design: .monospaced))
                    .foregroundStyle(Color.white.opacity(0.38))

                if bridge.isLoggedIn {
                    Text("\(bridge.mapName) · HP \(bridge.playerHP)/\(bridge.playerMaxHP)")
                        .font(.system(size: 13.5, design: .monospaced))
                        .foregroundStyle(Color.white.opacity(0.34))
                }

                if bridge.scriptEngine.isRunning {
                    Text("JS: \(bridge.scriptEngine.activeScriptName)")
                        .font(.system(size: 13.5, design: .monospaced))
                        .foregroundStyle(AQTheme.accent.opacity(0.45))
                }
                if bridge.gbotManager.isRunning {
                    Text(".gbot: \(bridge.gbotManager.activeName)")
                        .font(.system(size: 13.5, design: .monospaced))
                        .foregroundStyle(AQTheme.positive.opacity(0.45))
                }
                if !bridge.skadiManager.slots.isEmpty {
                    let online = bridge.skadiManager.slots.filter { $0.isConnected }.count
                    Text("SKADI: \(online)/\(bridge.skadiManager.slots.count) online")
                        .font(.system(size: 13.5, design: .monospaced))
                        .foregroundStyle(Color.white.opacity(0.34))
                }

                Text("RAM \(Int(bridge.ramMB)) MB · \(bridge.thermalLabel) · Battery \(bridge.batteryPercent)%")
                    .font(.system(size: 13, design: .monospaced))
                    .foregroundStyle(Color.white.opacity(0.28))

                Text("Hold 1.5s · Triple-Tap · Volume / Power / Shake to wake")
                    .font(.system(size: 12.5))
                    .foregroundStyle(Color.white.opacity(0.26))
                    .padding(.top, 8)

                Text("DOUBLE-TAP TO UNLOCK")
                    .font(.system(size: 13, weight: .bold, design: .monospaced))
                    .foregroundStyle(Color.white.opacity(0.45))
                    .padding(.horizontal, 18)
                    .frame(minHeight: AQMetrics.minTap)
                    .overlay(Rectangle().stroke(Color.white.opacity(0.22), lineWidth: 1))
                    .padding(.top, 6)
                    .onTapGesture(count: 2) {
                        bridge.emergencyExitHeadless(reason: "Unlock button")
                    }
            }
            .offset(burnInOffset)
        }
        .contentShape(Rectangle())
        .onTapGesture(count: 3) {
            bridge.emergencyExitHeadless(reason: "Triple-tap")
        }
        .onLongPressGesture(minimumDuration: 1.5, maximumDistance: 60) {
            bridge.emergencyExitHeadless(reason: "Long-press")
        }
    }
}

private struct ScriptsPanelView: View {
    @ObservedObject var engine: ScriptEngine
    let onEdit: (AQMSScript) -> Void

    @State private var searchText = ""
    @State private var selectedCategory = "All"

    private var categories: [String] {
        var cats = Set<String>()
        for s in engine.scripts { cats.insert(s.category) }
        return ["All"] + cats.sorted()
    }

    private var matchingScripts: [AQMSScript] {
        let q = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        return engine.scripts.filter { s in
            if selectedCategory != "All" && s.category != selectedCategory { return false }
            if q.isEmpty { return true }
            return s.name.localizedCaseInsensitiveContains(q) || s.category.localizedCaseInsensitiveContains(q)
        }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                AQSearchField(placeholder: "Search \(engine.scripts.count) JS scripts", text: $searchText)

                Button {
                    engine.updateScriptsFromRepo()
                } label: {
                    Image(systemName: "arrow.triangle.2.circlepath")
                        .font(.system(size: 15, weight: .semibold))
                        .frame(width: AQMetrics.minTap, height: AQMetrics.fieldHeight)
                }
                .aqRectButton(.outline)
                .disabled(engine.isUpdatingRepo)
            }

            if !engine.repoStatus.isEmpty {
                Text(engine.repoStatus)
                    .font(.system(size: 12, design: .monospaced))
                    .foregroundStyle(AQTheme.labelSecondary)
                    .lineLimit(1)
            }

            AQCategoryTabBar(categories: categories, selection: $selectedCategory)

            if engine.isRunning {
                AQRunningBanner(name: engine.activeScriptName) { engine.stop() }
            }

            Rectangle().fill(AQTheme.hairline).frame(height: 1)

            ScrollView {
                let allMatches = matchingScripts
                let shown = Array(allMatches.prefix(100))
                LazyVStack(alignment: .leading, spacing: 0) {
                    ForEach(shown) { script in
                        let isActive = engine.isRunning && engine.activeScriptName == script.name
                        VStack(spacing: 0) {
                            HStack(spacing: 8) {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(script.name)
                                        .font(.system(size: 14.5, weight: .medium))
                                        .foregroundStyle(isActive ? AQTheme.positive : AQTheme.labelPrimary)
                                        .lineLimit(1)
                                    Text(script.description)
                                        .font(.system(size: 12, design: .monospaced))
                                        .foregroundStyle(AQTheme.labelSecondary)
                                        .lineLimit(1)
                                }
                                .frame(maxWidth: .infinity, alignment: .leading)

                                Button {
                                    onEdit(script)
                                } label: {
                                    Image(systemName: "pencil")
                                        .font(.system(size: 14, weight: .semibold))
                                        .frame(width: AQMetrics.minTap, height: AQMetrics.minTap)
                                }
                                .aqRectButton(.outline)
                                .fixedSize()

                                Button {
                                    if isActive {
                                        engine.stop()
                                    } else {
                                        engine.run(script: script)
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
