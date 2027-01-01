import SwiftUI

enum AQTheme {
    static let panelBg = Color(red: 0.051, green: 0.055, blue: 0.067)
    static let railBg = Color(red: 0.035, green: 0.039, blue: 0.047)
    static let controlBg = Color(red: 0.090, green: 0.098, blue: 0.118)
    static let border = Color.white.opacity(0.14)
    static let hairline = Color.white.opacity(0.09)
    static let accent = Color(red: 0.90, green: 0.72, blue: 0.29)
    static let positive = Color(red: 0.13, green: 0.77, blue: 0.37)
    static let danger = Color(red: 0.94, green: 0.27, blue: 0.27)
    static let labelPrimary = Color.white.opacity(0.95)
    static let labelSecondary = Color.white.opacity(0.52)
}

enum AQMetrics {
    static let minTap: CGFloat = 44
    static let fieldHeight: CGFloat = 42
    static let rowMinHeight: CGFloat = 52
    static let railWidth: CGFloat = 72
}

enum AQButtonVariant {
    case accent
    case positive
    case danger
    case outline
}

struct AQRectButtonStyle: ButtonStyle {
    let variant: AQButtonVariant

    func makeBody(configuration: Configuration) -> some View {
        let bg: Color
        let fg: Color
        let stroke: Color

        switch variant {
        case .accent:
            bg = AQTheme.accent
            fg = .black
            stroke = AQTheme.accent
        case .positive:
            bg = AQTheme.positive
            fg = .black
            stroke = AQTheme.positive
        case .danger:
            bg = AQTheme.danger
            fg = .white
            stroke = AQTheme.danger
        case .outline:
            bg = AQTheme.controlBg
            fg = AQTheme.labelPrimary
            stroke = AQTheme.border
        }

        return configuration.label
            .foregroundStyle(fg)
            .background(bg.opacity(configuration.isPressed ? 0.72 : 1.0))
            .overlay(Rectangle().stroke(stroke, lineWidth: 1))
            .contentShape(Rectangle())
    }
}

extension View {
    func aqRectButton(_ variant: AQButtonVariant) -> some View {
        buttonStyle(AQRectButtonStyle(variant: variant))
    }
}

struct AQRectSegment<T: Hashable>: View {
    let items: [(T, String)]
    @Binding var selection: T

    var body: some View {
        HStack(spacing: 0) {
            ForEach(Array(items.enumerated()), id: \.offset) { idx, item in
                let active = (selection == item.0)
                Button {
                    selection = item.0
                } label: {
                    Text(item.1)
                        .font(.system(size: 13, weight: active ? .bold : .medium))
                        .lineLimit(1)
                        .frame(maxWidth: .infinity, minHeight: 36)
                        .background(active ? AQTheme.accent : AQTheme.controlBg)
                        .foregroundStyle(active ? .black : AQTheme.labelSecondary)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                if idx < items.count - 1 {
                    Rectangle().fill(AQTheme.border).frame(width: 1, height: 36)
                }
            }
        }
        .overlay(Rectangle().stroke(AQTheme.border, lineWidth: 1))
    }
}

struct AQSection<Content: View>: View {
    let title: String?
    let showDivider: Bool
    @ViewBuilder let content: () -> Content

    init(_ title: String? = nil, showDivider: Bool = true, @ViewBuilder content: @escaping () -> Content) {
        self.title = title
        self.showDivider = showDivider
        self.content = content
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            if let title {
                Text(title.uppercased())
                    .font(.system(size: 11, weight: .bold, design: .monospaced))
                    .tracking(1.0)
                    .foregroundStyle(AQTheme.labelSecondary)
            }
            content()
            if showDivider {
                Rectangle()
                    .fill(AQTheme.hairline)
                    .frame(height: 1)
                    .padding(.top, 6)
            }
        }
    }
}

struct AQFieldStyle: ViewModifier {
    func body(content: Content) -> some View {
        content
            .font(.system(size: 14.5))
            .foregroundStyle(AQTheme.labelPrimary)
            .padding(.horizontal, 10)
            .frame(minHeight: AQMetrics.fieldHeight)
            .background(AQTheme.controlBg)
            .overlay(Rectangle().stroke(AQTheme.border, lineWidth: 1))
    }
}

extension View {
    func aqField() -> some View {
        modifier(AQFieldStyle())
    }
}

struct AQSearchField: View {
    let placeholder: String
    @Binding var text: String

    var body: some View {
        HStack(spacing: 8) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: 13.5, weight: .medium))
                .foregroundStyle(AQTheme.labelSecondary)
            TextField(placeholder, text: $text)
                .font(.system(size: 14.5))
                .autocorrectionDisabled()
                .textInputAutocapitalization(.never)
            if !text.isEmpty {
                Button {
                    text = ""
                } label: {
                    Image(systemName: "xmark")
                        .font(.system(size: 12, weight: .bold))
                        .foregroundStyle(AQTheme.labelSecondary)
                        .frame(width: 32, height: 32)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.horizontal, 10)
        .frame(minHeight: AQMetrics.fieldHeight)
        .background(AQTheme.controlBg)
        .overlay(Rectangle().stroke(AQTheme.border, lineWidth: 1))
    }
}

struct AQCategoryTabBar: View {
    let categories: [String]
    @Binding var selection: String

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 16) {
                ForEach(categories, id: \.self) { cat in
                    let selected = (selection == cat)
                    Button {
                        selection = cat
                    } label: {
                        VStack(spacing: 5) {
                            Text(cat)
                                .font(.system(size: 13.5, weight: selected ? .bold : .regular))
                                .foregroundStyle(selected ? AQTheme.accent : AQTheme.labelSecondary)
                            Rectangle()
                                .fill(selected ? AQTheme.accent : Color.clear)
                                .frame(height: 2)
                        }
                        .frame(minHeight: 34)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
}

struct AQRunningBanner: View {
    let name: String
    let onStop: () -> Void

    var body: some View {
        HStack(spacing: 10) {
            Rectangle().fill(AQTheme.positive).frame(width: 4, height: 26)
            Text(name)
                .font(.system(size: 14, weight: .semibold))
                .foregroundStyle(AQTheme.labelPrimary)
                .lineLimit(1)
                .frame(maxWidth: .infinity, alignment: .leading)
            Button(action: onStop) {
                Text("STOP")
                    .font(.system(size: 12.5, weight: .bold, design: .monospaced))
                    .frame(minWidth: 68, minHeight: 36)
            }
            .aqRectButton(.danger)
        }
        .padding(.vertical, 4)
        .padding(.horizontal, 8)
        .background(AQTheme.positive.opacity(0.10))
        .overlay(Rectangle().stroke(AQTheme.positive.opacity(0.45), lineWidth: 1))
    }
}

struct BotToolsPanelView: View {
    @ObservedObject var bridge: PlayerBridge
    let onOpenLoadouts: () -> Void
    let onOpenQuests: () -> Void

    @State private var newDropInput = ""
    @State private var shopIdInput = ""
    @State private var buyItemInput = ""
    @State private var buyQtyInput = "1"
    @State private var packetInput = ""
    @State private var cellInput = "Enter"
    @State private var padInput = "Spawn"

    private let quickMaps = ["battleon", "yulgar", "icestormunder", "battleundera", "tercessuinotlim", "ultranulgath", "championdrakath"]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                HStack(spacing: 8) {
                    Button(action: onOpenLoadouts) {
                        Text("LOADOUTS")
                            .font(.system(size: 13.5, weight: .bold, design: .monospaced))
                            .frame(maxWidth: .infinity, minHeight: AQMetrics.minTap)
                    }
                    .aqRectButton(.accent)

                    Button(action: onOpenQuests) {
                        Text("QUESTS (\(bridge.questPinManager.pinned.count))")
                            .font(.system(size: 13.5, weight: .bold, design: .monospaced))
                            .frame(maxWidth: .infinity, minHeight: AQMetrics.minTap)
                    }
                    .aqRectButton(.outline)
                }

                AQSection("Fast Travel & Cell Jump") {
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 6) {
                            ForEach(quickMaps, id: \.self) { m in
                                Button {
                                    bridge.bot.join(m)
                                } label: {
                                    Text(m)
                                        .font(.system(size: 13, weight: .medium, design: .monospaced))
                                        .padding(.horizontal, 10)
                                        .frame(minHeight: 34)
                                }
                                .aqRectButton(.outline)
                            }
                        }
                    }

                    HStack(spacing: 8) {
                        TextField("Cell", text: $cellInput)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .aqField()
                        TextField("Pad", text: $padInput)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .aqField()
                        Button {
                            bridge.bot.jump(cell: cellInput, pad: padInput)
                        } label: {
                            Text("Jump")
                                .font(.system(size: 14, weight: .bold))
                                .padding(.horizontal, 16)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.accent)
                    }
                }

                AQSection("Drop Whitelist") {
                    Toggle("Auto-Pickup & Reject Others", isOn: $bridge.autoDropsEnabled)
                        .font(.system(size: 14.5))
                        .tint(AQTheme.accent)
                        .frame(minHeight: AQMetrics.minTap)

                    HStack(spacing: 8) {
                        TextField("Item name to keep", text: $newDropInput)
                            .autocorrectionDisabled()
                            .aqField()
                        Button {
                            bridge.addDropToWhitelist(newDropInput)
                            newDropInput = ""
                        } label: {
                            Text("Add")
                                .font(.system(size: 14, weight: .bold))
                                .padding(.horizontal, 16)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.outline)
                    }

                    if !bridge.dropWhitelist.isEmpty {
                        VStack(spacing: 0) {
                            ForEach(bridge.dropWhitelist, id: \.self) { item in
                                HStack(spacing: 8) {
                                    Text(item)
                                        .font(.system(size: 14))
                                        .foregroundStyle(AQTheme.labelPrimary)
                                        .lineLimit(1)
                                        .frame(maxWidth: .infinity, alignment: .leading)

                                    Button {
                                        bridge.bot.pickupDrop(item)
                                    } label: {
                                        Image(systemName: "arrow.down")
                                            .font(.system(size: 14, weight: .bold))
                                            .frame(width: 38, height: 38)
                                    }
                                    .aqRectButton(.outline)

                                    Button {
                                        bridge.removeDropFromWhitelist(item)
                                    } label: {
                                        Image(systemName: "xmark")
                                            .font(.system(size: 13, weight: .bold))
                                            .frame(width: 38, height: 38)
                                    }
                                    .aqRectButton(.outline)
                                }
                                .padding(.vertical, 4)
                                Rectangle().fill(AQTheme.hairline).frame(height: 1)
                            }
                        }
                    }
                }

                AQSection("Shop") {
                    HStack(spacing: 8) {
                        TextField("Shop ID", text: $shopIdInput)
                            .keyboardType(.numberPad)
                            .aqField()
                        Button {
                            if let sid = Int(shopIdInput) {
                                bridge.bot.loadShop(sid)
                                bridge.appendLog("[Shop] Loaded shop #\(sid)")
                            }
                        } label: {
                            Text("Load")
                                .font(.system(size: 14, weight: .bold))
                                .padding(.horizontal, 16)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.outline)
                    }
                    HStack(spacing: 8) {
                        TextField("Item name", text: $buyItemInput)
                            .autocorrectionDisabled()
                            .aqField()
                        TextField("Qty", text: $buyQtyInput)
                            .keyboardType(.numberPad)
                            .frame(width: 60)
                            .aqField()
                        Button {
                            let q = max(1, Int(buyQtyInput) ?? 1)
                            bridge.bot.buyItem(name: buyItemInput, quantity: q)
                        } label: {
                            Text("Buy")
                                .font(.system(size: 14, weight: .bold))
                                .padding(.horizontal, 16)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.accent)
                    }
                }

                AQSection("Raw Packet", showDivider: false) {
                    HStack(spacing: 8) {
                        TextField("%xt%zm%...%", text: $packetInput)
                            .font(.system(size: 13, design: .monospaced))
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .aqField()
                        Button {
                            bridge.sendRawPacket(packetInput)
                        } label: {
                            Text("Send")
                                .font(.system(size: 14, weight: .bold))
                                .padding(.horizontal, 16)
                                .frame(minHeight: AQMetrics.fieldHeight)
                        }
                        .aqRectButton(.outline)
                    }
                }
            }
            .padding(.bottom, 16)
        }
    }
}
