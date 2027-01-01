// © 2026 Wstratos & Nguyen Gia Bao. All rights reserved.
// SKADI Assistant iOS — Native Raw TCP (SmartFoxServer 1.x) & HTTPS Protocol Layer (0% GPU)

import Foundation
import Network
import zlib

struct SkadiServerInfo: Identifiable, Hashable {
    let name: String
    let ip: String
    let port: Int
    let playerCount: Int
    let maxPlayers: Int
    let online: Bool
    let upgradeOnly: Bool

    var id: String { name }
}

struct SkadiLoginResult {
    let success: Bool
    let username: String
    let userId: Int
    let token: String
    let errorMessage: String?
    let servers: [SkadiServerInfo]
}

enum SkadiPacketKind {
    case xml
    case jsonExt
    case stringExt
    case raw
}

struct SkadiDecodedPacket {
    let timestamp: Date
    let kind: SkadiPacketKind
    let wasCompressed: Bool
    let command: String
    let content: String
}

// MARK: - AqwPacketCodec (Z-packet zlib unpack + XML/JSON/XT classifier)

enum SkadiPacketCodec {
    private static let maxDecompressedBytes = 8 * 1024 * 1024

    static func encodeFrame(_ payload: String) -> Data {
        var data = Data(payload.utf8)
        data.append(0) // SmartFoxServer 1.x null terminator
        return data
    }

    static func decodeFrame(_ rawData: Data) -> SkadiDecodedPacket {
        let rawString = String(data: rawData, encoding: .utf8) ?? ""
        let (compressed, content) = unpackZPacketIfNeeded(rawString)
        let (kind, command) = classify(content)
        return SkadiDecodedPacket(
            timestamp: Date(),
            kind: kind,
            wasCompressed: compressed,
            command: command,
            content: content
        )
    }

    private static func unpackZPacketIfNeeded(_ raw: String) -> (Bool, String) {
        guard raw.first == "Z", raw.count > 8 else { return (false, raw) }
        var b64 = String(raw.dropFirst())
        let rem = b64.count % 4
        if rem > 0 {
            b64.append(String(repeating: "=", count: 4 - rem))
        }
        guard let compressed = Data(base64Encoded: b64, options: .ignoreUnknownCharacters),
              !compressed.isEmpty,
              let inflated = inflateZlib(compressed),
              let text = String(data: inflated, encoding: .utf8) else {
            return (false, raw)
        }
        return (true, text)
    }

    private static func inflateZlib(_ data: Data) -> Data? {
        var stream = z_stream()
        guard inflateInit_(&stream, ZLIB_VERSION, Int32(MemoryLayout<z_stream>.size)) == Z_OK else {
            return nil
        }
        defer { inflateEnd(&stream) }

        var output = Data()
        let chunkSize = 16384
        var buffer = [UInt8](repeating: 0, count: chunkSize)

        let status: Int32 = data.withUnsafeBytes { rawPtr in
            guard let base = rawPtr.bindMemory(to: Bytef.self).baseAddress else { return Z_DATA_ERROR }
            stream.next_in = UnsafeMutablePointer(mutating: base)
            stream.avail_in = uInt(data.count)

            while true {
                let res: Int32 = buffer.withUnsafeMutableBufferPointer { outPtr in
                    stream.next_out = outPtr.baseAddress
                    stream.avail_out = uInt(chunkSize)
                    return zlib.inflate(&stream, Z_NO_FLUSH)
                }
                let produced = chunkSize - Int(stream.avail_out)
                if produced > 0 {
                    if output.count + produced > maxDecompressedBytes { return Z_MEM_ERROR }
                    output.append(buffer, count: produced)
                }
                if res == Z_STREAM_END { return Z_OK }
                if res != Z_OK { return res }
            }
        }
        return status == Z_OK ? output : nil
    }

    static func classify(_ content: String) -> (SkadiPacketKind, String) {
        guard let first = content.first else { return (.raw, "") }
        if first == "<" {
            let action = extractXmlAttr(content, attr: "action")
            return (.xml, action.isEmpty ? "xml" : action)
        }
        if first == "{" {
            if let range = content.range(of: "\"cmd\":\""),
               let end = content[range.upperBound...].firstIndex(of: "\"") {
                return (.jsonExt, String(content[range.upperBound..<end]))
            }
            return (.jsonExt, "json")
        }
        if content.hasPrefix("%xt%") {
            let parts = content.split(separator: "%", omittingEmptySubsequences: true)
            if parts.count >= 2 {
                var cmd = String(parts[1])
                if cmd == "zm", parts.count >= 3 {
                    cmd = String(parts[2])
                }
                return (.stringExt, cmd)
            }
            return (.stringExt, "xt")
        }
        return (.raw, "raw")
    }

    private static func extractXmlAttr(_ xml: String, attr: String) -> String {
        for quote in ["'", "\""] {
            let token = "\(attr)=\(quote)"
            if let startRange = xml.range(of: token),
               let endIdx = xml[startRange.upperBound...].firstIndex(of: Character(quote)) {
                return String(xml[startRange.upperBound..<endIdx])
            }
        }
        return ""
    }
}

// MARK: - AqwHttpClient (HTTPS Login + GameVersion + Servers)

final class SkadiHttpClient {
    static let shared = SkadiHttpClient()

    private let session: URLSession = {
        let cfg = URLSessionConfiguration.ephemeral
        cfg.timeoutIntervalForRequest = 20
        cfg.httpAdditionalHeaders = [
            "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15"
        ]
        return URLSession(configuration: cfg)
    }()

    func login(username: String, password: String) async -> SkadiLoginResult {
        guard let url = URL(string: "https://game.aq.com/game/api/login/now") else {
            return SkadiLoginResult(success: false, username: username, userId: 0, token: "", errorMessage: "Invalid login URL", servers: [])
        }
        var req = URLRequest(url: url)
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        let bodyObj: [String: Any] = ["user": username, "pass": password, "option": 1]
        req.httpBody = try? JSONSerialization.data(withJSONObject: bodyObj)

        do {
            let (data, resp) = try await session.data(for: req)
            if let http = resp as? HTTPURLResponse, !(200...299).contains(http.statusCode) {
                return SkadiLoginResult(success: false, username: username, userId: 0, token: "", errorMessage: "HTTP \(http.statusCode)", servers: [])
            }
            guard let root = try JSONSerialization.jsonObject(with: data) as? [String: Any],
                  let loginEl = root["login"] as? [String: Any] else {
                return SkadiLoginResult(success: false, username: username, userId: 0, token: "", errorMessage: "Invalid login JSON", servers: [])
            }
            let ok = intValue(loginEl["bSuccess"]) == 1
            let msg = (loginEl["sMsg"] as? String) ?? ""
            if !ok {
                return SkadiLoginResult(success: false, username: username, userId: 0, token: "", errorMessage: msg.isEmpty ? "Login rejected" : msg, servers: [])
            }
            let token = (loginEl["sToken"] as? String) ?? ""
            let resolvedUser = (loginEl["unm"] as? String) ?? username
            let userId = intValue(loginEl["userid"])
            var servers: [SkadiServerInfo] = []
            if let arr = root["servers"] as? [[String: Any]] {
                servers = arr.map(parseServer)
            }
            if servers.isEmpty {
                servers = await fetchServers()
            }
            return SkadiLoginResult(
                success: !token.isEmpty,
                username: resolvedUser,
                userId: userId,
                token: token,
                errorMessage: token.isEmpty ? "Empty sToken" : nil,
                servers: servers
            )
        } catch {
            return SkadiLoginResult(success: false, username: username, userId: 0, token: "", errorMessage: error.localizedDescription, servers: [])
        }
    }

    func fetchGameVersion() async -> String {
        guard let url = URL(string: "https://game.aq.com/game/api/data/gameversion") else { return "5.31" }
        do {
            let (data, _) = try await session.data(from: url)
            if let root = try JSONSerialization.jsonObject(with: data) as? [String: Any],
               let ver = root["sVersion"] as? String, !ver.isEmpty {
                return ver.trimmingCharacters(in: .whitespacesAndNewlines)
            }
        } catch {}
        return "5.31"
    }

    func fetchServers() async -> [SkadiServerInfo] {
        for rawUrl in ["https://game.aq.com/game/api/data/servers", "https://content.aq.com/game/api/data/servers"] {
            guard let url = URL(string: rawUrl) else { continue }
            if let (data, _) = try? await session.data(from: url),
               let arr = try? JSONSerialization.jsonObject(with: data) as? [[String: Any]], !arr.isEmpty {
                return arr.map(parseServer)
            }
        }
        return []
    }

    static func selectServer(_ servers: [SkadiServerInfo], requestedName: String) -> SkadiServerInfo? {
        let trimmed = requestedName.trimmingCharacters(in: .whitespacesAndNewlines)
        if !trimmed.isEmpty {
            if let exact = servers.first(where: { $0.online && $0.name.caseInsensitiveCompare(trimmed) == .orderedSame }) {
                return exact
            }
            if let partial = servers.first(where: { $0.online && $0.name.localizedCaseInsensitiveContains(trimmed) }) {
                return partial
            }
        }
        return servers.first(where: { $0.online && !$0.upgradeOnly && !$0.name.localizedCaseInsensitiveContains("Test") })
            ?? servers.first(where: { $0.online })
    }

    private func parseServer(_ d: [String: Any]) -> SkadiServerInfo {
        SkadiServerInfo(
            name: (d["sName"] as? String) ?? "",
            ip: (d["sIP"] as? String) ?? "",
            port: intValue(d["iPort"], fallback: 5588),
            playerCount: intValue(d["iCount"]),
            maxPlayers: intValue(d["iMax"]),
            online: intValue(d["bOnline"], fallback: 1) == 1,
            upgradeOnly: intValue(d["bUpg"]) == 1
        )
    }

    private func intValue(_ val: Any?, fallback: Int = 0) -> Int {
        if let n = val as? NSNumber { return n.intValue }
        if let s = val as? String, let i = Int(s) { return i }
        return fallback
    }
}

// MARK: - SmartFoxClient (Native Network.framework NWConnection TCP)

final class SkadiSmartFoxClient: @unchecked Sendable {
    private static let queueKey = DispatchSpecificKey<UInt8>()
    private let queue: DispatchQueue = {
        let q = DispatchQueue(label: "com.wstratos.skadi.sfs", qos: .utility)
        q.setSpecific(key: queueKey, value: 1)
        return q
    }()
    private var connection: NWConnection?
    private var receiveBuffer = Data()
    private var keepAliveTimer: DispatchSourceTimer?
    private var isClosed = true

    var onPacket: ((SkadiDecodedPacket) -> Void)?
    var onDisconnected: ((String) -> Void)?

    private var connectContinuation: CheckedContinuation<Void, Error>?
    private var apiOkContinuation: CheckedContinuation<Void, Error>?
    private var loginRespContinuation: CheckedContinuation<String, Error>?

    var isConnected: Bool {
        if DispatchQueue.getSpecific(key: Self.queueKey) != nil {
            return !isClosed && connection != nil
        }
        return queue.sync { !isClosed && connection != nil }
    }

    func connectAndHandshake(
        host: String,
        port: Int,
        username: String,
        token: String,
        clientVersion: String,
        onLog: @escaping (String) -> Void
    ) async throws {
        disconnect()
        guard let nwPort = NWEndpoint.Port(rawValue: UInt16(port)) else {
            throw NSError(domain: "SkadiSFS", code: 1, userInfo: [NSLocalizedDescriptionKey: "Invalid port \(port)"])
        }

        let params = NWParameters.tcp
        if let tcpOpts = params.defaultProtocolStack.transportProtocol as? NWProtocolTCP.Options {
            tcpOpts.noDelay = true
            tcpOpts.enableKeepalive = true
        }

        let conn = NWConnection(host: NWEndpoint.Host(host), port: nwPort, using: params)
        queue.sync {
            self.isClosed = false
            self.receiveBuffer.removeAll(keepingCapacity: true)
            self.connection = conn
        }

        do {
            try await withCheckedThrowingContinuation { (cont: CheckedContinuation<Void, Error>) in
                queue.async {
                    self.connectContinuation = cont
                    self.queue.asyncAfter(deadline: .now() + 15) { [weak self] in
                        guard let self, let pending = self.connectContinuation else { return }
                        self.connectContinuation = nil
                        conn.stateUpdateHandler = nil
                        conn.cancel()
                        self.handleDisconnect("TCP connect timeout")
                        pending.resume(throwing: NSError(domain: "SkadiSFS", code: 5, userInfo: [NSLocalizedDescriptionKey: "TCP connect timeout"]))
                    }
                    conn.stateUpdateHandler = { [weak self] state in
                        guard let self else { return }
                        switch state {
                        case .ready:
                            if let pending = self.connectContinuation {
                                self.connectContinuation = nil
                                pending.resume()
                            }
                        case .failed(let err):
                            if let pending = self.connectContinuation {
                                self.connectContinuation = nil
                                pending.resume(throwing: err)
                            } else {
                                self.handleDisconnect("TCP failed: \(err.localizedDescription)")
                            }
                        case .cancelled:
                            if let pending = self.connectContinuation {
                                self.connectContinuation = nil
                                pending.resume(throwing: CancellationError())
                            }
                        default:
                            break
                        }
                    }
                    conn.start(queue: self.queue)
                }
            }

            onLog("[TCP] Connected \(host):\(port)")
            queue.async { [weak self] in self?.startReceiveLoop() }

            // 1. SmartFox verChk (15s timeout)
            let verChk = "<msg t='sys'><body action='verChk' r='0'><ver v='157' /></body></msg>"
            try await withCheckedThrowingContinuation { (cont: CheckedContinuation<Void, Error>) in
                queue.async {
                    self.apiOkContinuation = cont
                    self.sendRawInternal(verChk)
                    self.queue.asyncAfter(deadline: .now() + 15) { [weak self] in
                        if let pending = self?.apiOkContinuation {
                            self?.apiOkContinuation = nil
                            pending.resume(throwing: NSError(domain: "SkadiSFS", code: 6, userInfo: [NSLocalizedDescriptionKey: "SmartFox apiOK timeout"]))
                        }
                    }
                }
            }
            onLog("[TCP] apiOK")

            // 2. SmartFox login into AQW zone_master (15s timeout)
            let ver = clientVersion.isEmpty ? "5.31" : clientVersion
            let sfsNick = "SPIDER#0001~\(username)~\(ver)"
            let loginXml = "<msg t='sys'><body action='login' r='0'><login z='zone_master'><nick><![CDATA[\(sfsNick)]]></nick><pword><![CDATA[\(token)]]></pword></login></body></msg>"
            let loginResp = try await withCheckedThrowingContinuation { (cont: CheckedContinuation<String, Error>) in
                queue.async {
                    self.loginRespContinuation = cont
                    self.sendRawInternal(loginXml)
                    self.queue.asyncAfter(deadline: .now() + 15) { [weak self] in
                        if let pending = self?.loginRespContinuation {
                            self?.loginRespContinuation = nil
                            pending.resume(throwing: NSError(domain: "SkadiSFS", code: 7, userInfo: [NSLocalizedDescriptionKey: "SmartFox loginResponse timeout"]))
                        }
                    }
                }
            }

            let parts = loginResp.split(separator: "%", omittingEmptySubsequences: false)
            let okFlag = parts.count > 4 ? String(parts[4]).trimmingCharacters(in: .whitespaces).lowercased() : ""
            guard okFlag == "true" || okFlag == "1" else {
                let reason = parts.count > 7 ? parts.dropFirst(7).joined(separator: " ") : loginResp
                throw NSError(domain: "SkadiSFS", code: 2, userInfo: [NSLocalizedDescriptionKey: "Login rejected: \(reason)"])
            }
            onLog("[TCP] loginResponse OK")

            // 3. AQW firstJoin
            sendRaw("%xt%zm%firstJoin%1%")
            sendRaw("%xt%zm%cmd%1%ignoreList%$clearAll%")
            queue.async { [weak self] in self?.startKeepAlive() }
        } catch {
            disconnect()
            throw error
        }
    }

    func sendRaw(_ payload: String) {
        queue.async { [weak self] in
            self?.sendRawInternal(payload)
        }
    }

    private func sendRawInternal(_ payload: String) {
        guard !isClosed, let conn = connection else { return }
        let frame = SkadiPacketCodec.encodeFrame(payload)
        conn.send(content: frame, completion: .idempotent)
    }

    private func startReceiveLoop() {
        guard !isClosed, let conn = connection else { return }
        conn.receive(minimumIncompleteLength: 1, maximumLength: 16384) { [weak self] data, _, isComplete, error in
            guard let self, !self.isClosed else { return }
            if let data, !data.isEmpty {
                self.receiveBuffer.append(data)
                self.drainFrames()
            }
            if let error {
                self.handleDisconnect("Read error: \(error.localizedDescription)")
                return
            }
            if isComplete {
                self.handleDisconnect("Remote EOF")
                return
            }
            self.startReceiveLoop()
        }
    }

    private func drainFrames() {
        while let zeroIdx = receiveBuffer.firstIndex(of: 0) {
            let frameData = receiveBuffer.prefix(upTo: zeroIdx)
            receiveBuffer.removeSubrange(...zeroIdx)
            guard !frameData.isEmpty else { continue }
            let packet = SkadiPacketCodec.decodeFrame(Data(frameData))
            handleHandshakeSignals(packet)
            onPacket?(packet)
        }
    }

    private func handleHandshakeSignals(_ packet: SkadiDecodedPacket) {
        if packet.kind == .xml {
            if packet.command == "apiOK" || packet.content.contains("action='apiOK'") || packet.content.contains("action=\"apiOK\"") {
                apiOkContinuation?.resume()
                apiOkContinuation = nil
            } else if packet.command == "apiKO" || packet.command == "logKO" {
                let err = NSError(domain: "SkadiSFS", code: 3, userInfo: [NSLocalizedDescriptionKey: packet.command])
                apiOkContinuation?.resume(throwing: err)
                apiOkContinuation = nil
                loginRespContinuation?.resume(throwing: err)
                loginRespContinuation = nil
            }
        } else if packet.kind == .stringExt && packet.command == "loginResponse" {
            loginRespContinuation?.resume(returning: packet.content)
            loginRespContinuation = nil
        }
    }

    private func startKeepAlive() {
        keepAliveTimer?.cancel()
        let timer = DispatchSource.makeTimerSource(queue: queue)
        timer.schedule(deadline: .now() + 45, repeating: 45)
        timer.setEventHandler { [weak self] in
            self?.sendRawInternal("%xt%zm%afk%1%false%")
        }
        timer.resume()
        keepAliveTimer = timer
    }

    private func handleDisconnect(_ reason: String) {
        guard !isClosed else { return }
        isClosed = true
        keepAliveTimer?.cancel()
        keepAliveTimer = nil
        connection?.stateUpdateHandler = nil
        connection?.cancel()
        connection = nil
        let err = NSError(domain: "SkadiSFS", code: 4, userInfo: [NSLocalizedDescriptionKey: reason])
        connectContinuation?.resume(throwing: err)
        connectContinuation = nil
        apiOkContinuation?.resume(throwing: err)
        apiOkContinuation = nil
        loginRespContinuation?.resume(throwing: err)
        loginRespContinuation = nil
        let cb = onDisconnected
        DispatchQueue.global(qos: .utility).async {
            cb?(reason)
        }
    }

    func disconnect() {
        let work = {
            self.isClosed = true
            self.keepAliveTimer?.cancel()
            self.keepAliveTimer = nil
            self.connection?.stateUpdateHandler = nil
            self.connection?.cancel()
            self.connection = nil
            self.receiveBuffer.removeAll(keepingCapacity: false)
            self.connectContinuation?.resume(throwing: CancellationError())
            self.connectContinuation = nil
            self.apiOkContinuation?.resume(throwing: CancellationError())
            self.apiOkContinuation = nil
            self.loginRespContinuation?.resume(throwing: CancellationError())
            self.loginRespContinuation = nil
        }
        if DispatchQueue.getSpecific(key: Self.queueKey) != nil {
            work()
        } else {
            queue.sync(execute: work)
        }
    }
}
