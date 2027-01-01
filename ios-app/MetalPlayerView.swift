import SwiftUI
import UIKit
import QuartzCore

class MetalContainerView: UIView {
    override class var layerClass: AnyClass { CAMetalLayer.self }

    var metalLayer: CAMetalLayer { layer as! CAMetalLayer }
    weak var bridge: PlayerBridge?
    private var didStart = false
    private var lastDrawableSize: CGSize = .zero

    private enum SwipeMode { case none, pending, scroll, pass }
    private var swipeMode: SwipeMode = .none
    private var touchStart: CGPoint = .zero
    private var touchStartTime: TimeInterval = 0
    private var lastTouchY: CGFloat = 0
    private var scrollLineAcc: Double = 0
    private var wheelScrollAcc: Double = 0
    private var recentY: [(t: TimeInterval, y: CGFloat)] = []
    private var flingTimer: Timer?
    private var flingVelocity: Double = 0

    var allowSoftwareKeyboard: Bool = false
    func updateSecureTextEntry(_ secure: Bool) -> Bool { false }

    override var canBecomeFirstResponder: Bool {
        ProcessInfo.processInfo.isiOSAppOnMac || allowSoftwareKeyboard
    }

    override init(frame: CGRect) {
        super.init(frame: frame)
        backgroundColor = .black
        isUserInteractionEnabled = true
        isMultipleTouchEnabled = false
        let scale = min(UIScreen.main.scale, 2.0)
        contentScaleFactor = scale
        metalLayer.contentsScale = scale
        metalLayer.pixelFormat = .bgra8Unorm
        metalLayer.framebufferOnly = true
        metalLayer.presentsWithTransaction = false

        let hover = UIHoverGestureRecognizer(target: self, action: #selector(handleHover(_:)))
        addGestureRecognizer(hover)

        let wheelPan = UIPanGestureRecognizer(target: self, action: #selector(handleScrollWheel(_:)))
        wheelPan.allowedScrollTypesMask = [.continuous, .discrete]
        wheelPan.minimumNumberOfTouches = 0
        wheelPan.maximumNumberOfTouches = 0
        addGestureRecognizer(wheelPan)
    }

    required init?(coder: NSCoder) {
        fatalError("init(coder:) has not been implemented")
    }

    override func didMoveToWindow() {
        super.didMoveToWindow()
        if window != nil && ProcessInfo.processInfo.isiOSAppOnMac {
            DispatchQueue.main.async { [weak self] in
                _ = self?.becomeFirstResponder()
            }
        }
    }

    override func layoutSubviews() {
        super.layoutSubviews()
        guard window != nil, bounds.width > 1, bounds.height > 1 else { return }
        let rawW = Double(bounds.width * contentScaleFactor)
        let rawH = Double(bounds.height * contentScaleFactor)
        let maxEdge = max(rawW, rawH)
        let capFactor = maxEdge > 1920.0 ? (1920.0 / maxEdge) : 1.0
        let w = max(1, UInt32((rawW * capFactor).rounded()))
        let h = max(1, UInt32((rawH * capFactor).rounded()))
        let effectiveScale = Double(contentScaleFactor) * capFactor
        let size = CGSize(width: CGFloat(w), height: CGFloat(h))
        if size != lastDrawableSize {
            lastDrawableSize = size
            metalLayer.drawableSize = size
        }

        guard let bridge else { return }
        bridge.attachMetalView(self)
        if !didStart {
            didStart = true
            bridge.start(layer: metalLayer, width: w, height: h, scale: effectiveScale)
        } else {
            bridge.resize(width: w, height: h, scale: effectiveScale)
        }
    }

    private func toDrawablePoint(_ point: CGPoint) -> (Double, Double) {
        guard bounds.width > 0, bounds.height > 0 else { return (0, 0) }
        let dx = Double(point.x / bounds.width) * Double(metalLayer.drawableSize.width)
        let dy = Double(point.y / bounds.height) * Double(metalLayer.drawableSize.height)
        return (dx, dy)
    }

    @objc private func handleHover(_ recognizer: UIHoverGestureRecognizer) {
        guard recognizer.state == .began || recognizer.state == .changed else { return }
        let (x, y) = toDrawablePoint(recognizer.location(in: self))
        bridge?.sendPointer(kind: 0, x: x, y: y)
    }

    @objc private func handleScrollWheel(_ recognizer: UIPanGestureRecognizer) {
        guard recognizer.state == .began || recognizer.state == .changed else {
            wheelScrollAcc = 0
            return
        }
        let loc = recognizer.location(in: self)
        let (x, y) = toDrawablePoint(loc)
        bridge?.sendPointer(kind: 0, x: x, y: y)
        let dy = recognizer.translation(in: self).y
        recognizer.setTranslation(.zero, in: self)
        wheelScrollAcc += Double(dy) / 14.0
        let lines = wheelScrollAcc.rounded(.towardZero)
        if lines != 0 {
            wheelScrollAcc -= lines
            bridge?.sendWheel(lines: lines)
        }
    }

    private func stopFling() {
        flingTimer?.invalidate()
        flingTimer = nil
        flingVelocity = 0
    }

    private func emitScrollDelta(ptDeltaY: CGFloat) {
        let stageScale = max(0.5, Double(min(bounds.width / 960.0, bounds.height / 550.0)))
        scrollLineAcc += (Double(ptDeltaY) / stageScale) / 14.0
        let lines = scrollLineAcc.rounded(.towardZero)
        if lines != 0 {
            scrollLineAcc -= lines
            bridge?.sendWheel(lines: -lines)
        }
    }

    override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent?) {
        stopFling()
        if ProcessInfo.processInfo.isiOSAppOnMac && !isFirstResponder {
            _ = becomeFirstResponder()
        }
        guard let t = touches.first else { return }
        let pt = t.location(in: self)
        touchStart = pt
        touchStartTime = t.timestamp
        lastTouchY = pt.y
        scrollLineAcc = 0
        recentY = [(t.timestamp, pt.y)]
        let isPointerOrMac = ProcessInfo.processInfo.isiOSAppOnMac || t.type == .indirectPointer
        swipeMode = (!isPointerOrMac && (bridge?.touchScrollEnabled ?? true)) ? .pending : .pass
        let (x, y) = toDrawablePoint(pt)
        bridge?.sendPointer(kind: 1, x: x, y: y)
    }

    override func touchesMoved(_ touches: Set<UITouch>, with event: UIEvent?) {
        guard let t = touches.first else { return }
        let pt = t.location(in: self)
        if swipeMode == .pending {
            let dx = pt.x - touchStart.x
            let dy = pt.y - touchStart.y
            let heldLongEnoughForDrag = (t.timestamp - touchStartTime) >= 0.20
            if heldLongEnoughForDrag || (abs(dx) > 10 && abs(dx) > abs(dy)) {
                swipeMode = .pass
            } else if abs(dy) > 12 && abs(dy) > 1.3 * abs(dx) {
                swipeMode = .scroll
                lastTouchY = touchStart.y
            }
        }
        if swipeMode == .scroll {
            let dy = lastTouchY - pt.y
            lastTouchY = pt.y
            emitScrollDelta(ptDeltaY: dy)
            recentY.append((t.timestamp, pt.y))
            while recentY.count > 2, let first = recentY.first, t.timestamp - first.t > 0.12 {
                recentY.removeFirst()
            }
            return
        }
        let (x, y) = toDrawablePoint(pt)
        bridge?.sendPointer(kind: 0, x: x, y: y)
    }

    override func touchesEnded(_ touches: Set<UITouch>, with event: UIEvent?) {
        guard let t = touches.first else { return }
        let wasScroll = (swipeMode == .scroll)
        swipeMode = .none
        if wasScroll {
            bridge?.sendPointer(kind: 0, x: -10000, y: -10000)
            bridge?.sendPointer(kind: 2, x: -10000, y: -10000)
            let (ox, oy) = toDrawablePoint(touchStart)
            bridge?.sendPointer(kind: 0, x: ox, y: oy)
            startFlingIfNeeded()
            return
        }
        let (x, y) = toDrawablePoint(t.location(in: self))
        bridge?.sendPointer(kind: 2, x: x, y: y)
        if ProcessInfo.processInfo.isiOSAppOnMac && !isFirstResponder {
            _ = becomeFirstResponder()
        }
        bridge?.refreshTextFocus()
    }

    override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent?) {
        stopFling()
        swipeMode = .none
        guard let t = touches.first else { return }
        let (x, y) = toDrawablePoint(t.location(in: self))
        bridge?.sendPointer(kind: 2, x: x, y: y)
        if ProcessInfo.processInfo.isiOSAppOnMac && !isFirstResponder {
            _ = becomeFirstResponder()
        }
        bridge?.refreshTextFocus()
    }

    private func startFlingIfNeeded() {
        guard recentY.count >= 2, let a = recentY.first, let b = recentY.last else { return }
        let dt = max(0.012, b.t - a.t)
        let vel = Double(a.y - b.y) / dt
        guard abs(vel) > 120 else { return }
        flingVelocity = max(-2200, min(2200, vel))
        flingTimer = Timer.scheduledTimer(withTimeInterval: 1.0 / 60.0, repeats: true) { [weak self] timer in
            guard let self else { timer.invalidate(); return }
            self.emitScrollDelta(ptDeltaY: CGFloat(self.flingVelocity / 60.0))
            self.flingVelocity *= 0.90
            if abs(self.flingVelocity) < 35 {
                self.stopFling()
            }
        }
    }

    override func pressesBegan(_ presses: Set<UIPress>, with event: UIPressesEvent?) {
        var handled = false
        for press in presses {
            if let key = press.key, key.modifierFlags.contains(.command) {
                switch key.keyCode {
                case .keyboardA:
                    bridge?.sendKey(isDown: true, ascii: 0x1001)
                    handled = true
                    continue
                case .keyboardV:
                    if let clip = UIPasteboard.general.string {
                        let ascii = String(clip.unicodeScalars.filter { $0.value >= 32 && $0.value <= 126 })
                        if !ascii.isEmpty {
                            bridge?.sendText(ascii)
                        }
                    }
                    handled = true
                    continue
                default:

                    continue
                }
            }
            if let code = mapPressToAscii(press) {
                bridge?.sendKey(isDown: true, ascii: code)
                handled = true
            }
        }
        if !handled {
            super.pressesBegan(presses, with: event)
        }
    }

    override func pressesEnded(_ presses: Set<UIPress>, with event: UIPressesEvent?) {
        var handled = false
        for press in presses {
            if let key = press.key, key.modifierFlags.contains(.command) {
                if key.keyCode == .keyboardA || key.keyCode == .keyboardV {
                    handled = true
                }
                continue
            }
            if let code = mapPressToAscii(press) {
                bridge?.sendKey(isDown: false, ascii: code)
                handled = true
            }
        }
        if !handled {
            super.pressesEnded(presses, with: event)
        }
    }

    private func mapPressToAscii(_ press: UIPress) -> UInt32? {
        guard let key = press.key else { return nil }
        let shift = key.modifierFlags.contains(.shift)
        let caps = key.modifierFlags.contains(.alphaShift)
        let upper = shift != caps

        switch key.keyCode {
        case .keyboardDeleteOrBackspace: return 8
        case .keyboardTab: return 9
        case .keyboardReturnOrEnter, .keypadEnter: return 13
        case .keyboardEscape: return 27
        case .keyboardSpacebar: return 32
        case .keyboardLeftArrow: return 0x1025
        case .keyboardUpArrow: return 0x1026
        case .keyboardRightArrow: return 0x1027
        case .keyboardDownArrow: return 0x1028
        case .keyboardDeleteForward: return 127

        case .keyboardA: return upper ? 65 : 97
        case .keyboardB: return upper ? 66 : 98
        case .keyboardC: return upper ? 67 : 99
        case .keyboardD: return upper ? 68 : 100
        case .keyboardE: return upper ? 69 : 101
        case .keyboardF: return upper ? 70 : 102
        case .keyboardG: return upper ? 71 : 103
        case .keyboardH: return upper ? 72 : 104
        case .keyboardI: return upper ? 73 : 105
        case .keyboardJ: return upper ? 74 : 106
        case .keyboardK: return upper ? 75 : 107
        case .keyboardL: return upper ? 76 : 108
        case .keyboardM: return upper ? 77 : 109
        case .keyboardN: return upper ? 78 : 110
        case .keyboardO: return upper ? 79 : 111
        case .keyboardP: return upper ? 80 : 112
        case .keyboardQ: return upper ? 81 : 113
        case .keyboardR: return upper ? 82 : 114
        case .keyboardS: return upper ? 83 : 115
        case .keyboardT: return upper ? 84 : 116
        case .keyboardU: return upper ? 85 : 117
        case .keyboardV: return upper ? 86 : 118
        case .keyboardW: return upper ? 87 : 119
        case .keyboardX: return upper ? 88 : 120
        case .keyboardY: return upper ? 89 : 121
        case .keyboardZ: return upper ? 90 : 122

        case .keyboard0: return shift ? 41 : 48
        case .keyboard1: return shift ? 33 : 49
        case .keyboard2: return shift ? 64 : 50
        case .keyboard3: return shift ? 35 : 51
        case .keyboard4: return shift ? 36 : 52
        case .keyboard5: return shift ? 37 : 53
        case .keyboard6: return shift ? 94 : 54
        case .keyboard7: return shift ? 38 : 55
        case .keyboard8: return shift ? 42 : 56
        case .keyboard9: return shift ? 40 : 57

        case .keyboardHyphen: return shift ? 95 : 45
        case .keyboardEqualSign: return shift ? 43 : 61
        case .keyboardOpenBracket: return shift ? 123 : 91
        case .keyboardCloseBracket: return shift ? 125 : 93
        case .keyboardBackslash: return shift ? 124 : 92
        case .keyboardSemicolon: return shift ? 58 : 59
        case .keyboardQuote: return shift ? 34 : 39
        case .keyboardGraveAccentAndTilde: return shift ? 126 : 96
        case .keyboardComma: return shift ? 60 : 44
        case .keyboardPeriod: return shift ? 62 : 46
        case .keyboardSlash: return shift ? 63 : 47

        case .keypad0: return 48
        case .keypad1: return 49
        case .keypad2: return 50
        case .keypad3: return 51
        case .keypad4: return 52
        case .keypad5: return 53
        case .keypad6: return 54
        case .keypad7: return 55
        case .keypad8: return 56
        case .keypad9: return 57
        case .keypadPeriod: return 46
        case .keypadPlus: return 43
        case .keypadHyphen: return 45
        case .keypadAsterisk: return 42
        case .keypadSlash: return 47

        default:
            if let scalar = key.characters.unicodeScalars.first, scalar.value >= 32 && scalar.value <= 126 {
                return scalar.value
            }
            if let scalar = key.charactersIgnoringModifiers.unicodeScalars.first, scalar.value >= 32 && scalar.value <= 126 {
                return scalar.value
            }
            return nil
        }
    }
}

final class IOSMetalContainerView: MetalContainerView, UIKeyInput {
    var hasText: Bool { true }
    var isSecureTextEntry: Bool = false
    var keyboardType: UIKeyboardType = .asciiCapable

    override func updateSecureTextEntry(_ secure: Bool) -> Bool {
        let changed = (isSecureTextEntry != secure)
        isSecureTextEntry = secure
        return changed
    }
    var autocorrectionType: UITextAutocorrectionType = .no
    var autocapitalizationType: UITextAutocapitalizationType = .none
    var spellCheckingType: UITextSpellCheckingType = .no
    var smartQuotesType: UITextSmartQuotesType = .no
    var smartDashesType: UITextSmartDashesType = .no
    var keyboardAppearance: UIKeyboardAppearance = .dark
    var returnKeyType: UIReturnKeyType = .done

    private lazy var keyboardAccessoryBar: UIToolbar = {
        let bar = UIToolbar(frame: CGRect(x: 0, y: 0, width: 320, height: 44))
        bar.barStyle = .black
        bar.isTranslucent = true
        let flex = UIBarButtonItem(barButtonSystemItem: .flexibleSpace, target: nil, action: nil)
        let done = UIBarButtonItem(title: "Done", style: .done, target: self, action: #selector(handleKeyboardDone))
        done.tintColor = UIColor(red: 0.90, green: 0.72, blue: 0.29, alpha: 1.0)
        bar.items = [flex, done]
        bar.sizeToFit()
        return bar
    }()

    override var inputAccessoryView: UIView? {
        keyboardAccessoryBar
    }

    @objc private func handleKeyboardDone() {
        bridge?.clearTextFocusAndDismissKeyboard()
    }

    func insertText(_ text: String) {
        if text == "\n" || text == "\r" {
            bridge?.sendKey(isDown: true, ascii: 13)
            bridge?.sendKey(isDown: false, ascii: 13)
            bridge?.clearTextFocusAndDismissKeyboard()
        } else {
            let ascii = String(text.unicodeScalars.filter { $0.value >= 32 && $0.value <= 126 })
            if !ascii.isEmpty {
                bridge?.sendText(ascii)
            }
        }
    }

    func deleteBackward() {
        bridge?.sendKey(isDown: true, ascii: 8)
        bridge?.sendKey(isDown: false, ascii: 8)
    }
}

struct MetalPlayerView: UIViewRepresentable {
    @ObservedObject var bridge: PlayerBridge

    func makeUIView(context: Context) -> MetalContainerView {
        let view: MetalContainerView = ProcessInfo.processInfo.isiOSAppOnMac
            ? MetalContainerView()
            : IOSMetalContainerView()
        view.bridge = bridge
        return view
    }

    func updateUIView(_ uiView: MetalContainerView, context: Context) {
        uiView.bridge = bridge
    }
}
