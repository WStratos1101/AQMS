import CryptoKit
import Foundation
import Security

enum KeychainHelper {
    private static let service = "com.wstratos.aqms.credentials"
    private static let vaultLock = NSLock()

    @discardableResult
    static func save(password: String, account: String) -> Bool {
        if password.isEmpty {
            delete(account: account)
            return true
        }
        guard let data = password.data(using: .utf8) else { return false }

        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecAttrAccount as String: account
        ]
        SecItemDelete(query as CFDictionary)

        var attrs = query
        attrs[kSecValueData as String] = data
        attrs[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        let status = SecItemAdd(attrs as CFDictionary, nil)
        if status == errSecSuccess {
            vaultLock.withLock { removeVaultEntry(account: account) }
            return true
        }

        return vaultLock.withLock { saveToEncryptedVault(data: data, account: account) }
    }

    static func load(account: String) -> String? {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecAttrAccount as String: account,
            kSecReturnData as String: true,
            kSecMatchLimit as String: kSecMatchLimitOne
        ]
        var result: AnyObject?
        let status = SecItemCopyMatching(query as CFDictionary, &result)
        if status == errSecSuccess, let data = result as? Data, let str = String(data: data, encoding: .utf8) {
            return str
        }
        return vaultLock.withLock { loadFromEncryptedVault(account: account) }
    }

    static func delete(account: String) {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecAttrAccount as String: account
        ]
        SecItemDelete(query as CFDictionary)
        vaultLock.withLock { removeVaultEntry(account: account) }
    }

    private static func vaultDirectory() -> URL? {
        let fm = FileManager.default
        guard let base = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else { return nil }
        var dir = base.appendingPathComponent("AQMS/.vault", isDirectory: true)
        if !fm.fileExists(atPath: dir.path) {
            try? fm.createDirectory(
                at: dir,
                withIntermediateDirectories: true,
                attributes: [.posixPermissions: 0o700]
            )
            var values = URLResourceValues()
            values.isExcludedFromBackup = true
            try? dir.setResourceValues(values)
        }
        return dir
    }

    private static func masterKey(in dir: URL, createIfMissing: Bool) -> SymmetricKey? {
        var keyURL = dir.appendingPathComponent(".master.key")
        let fm = FileManager.default
        if fm.fileExists(atPath: keyURL.path) {
            guard let existing = try? Data(contentsOf: keyURL), existing.count == 32 else {
                return nil
            }
            return SymmetricKey(data: existing)
        }
        guard createIfMissing else { return nil }
        let fresh = SymmetricKey(size: .bits256)
        let raw = fresh.withUnsafeBytes { Data($0) }
        do {
            try raw.write(to: keyURL, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
            try? fm.setAttributes([.posixPermissions: 0o600], ofItemAtPath: keyURL.path)
            var values = URLResourceValues()
            values.isExcludedFromBackup = true
            try? keyURL.setResourceValues(values)
            return fresh
        } catch {
            return nil
        }
    }

    private static func derivedKey(for account: String, master: SymmetricKey) -> SymmetricKey {
        HKDF<SHA256>.deriveKey(
            inputKeyMaterial: master,
            salt: Data(service.utf8),
            info: Data(account.utf8),
            outputByteCount: 32
        )
    }

    private static func entryURL(for account: String, in dir: URL) -> URL {
        let digest = SHA256.hash(data: Data(account.utf8))
        let hex = digest.map { String(format: "%02x", $0) }.joined()
        return dir.appendingPathComponent("\(hex).enc")
    }

    private static func saveToEncryptedVault(data: Data, account: String) -> Bool {
        guard let dir = vaultDirectory(), let master = masterKey(in: dir, createIfMissing: true) else { return false }
        let key = derivedKey(for: account, master: master)
        guard let sealed = try? AES.GCM.seal(data, using: key, authenticating: Data(account.utf8)),
              let combined = sealed.combined else {
            return false
        }
        var url = entryURL(for: account, in: dir)
        do {
            try combined.write(to: url, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
            try? FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: url.path)
            var values = URLResourceValues()
            values.isExcludedFromBackup = true
            try? url.setResourceValues(values)
            return true
        } catch {
            return false
        }
    }

    private static func loadFromEncryptedVault(account: String) -> String? {
        guard let dir = vaultDirectory(), let master = masterKey(in: dir, createIfMissing: false) else { return nil }
        let url = entryURL(for: account, in: dir)
        guard let combined = try? Data(contentsOf: url),
              let box = try? AES.GCM.SealedBox(combined: combined) else {
            return nil
        }
        let key = derivedKey(for: account, master: master)
        guard let plain = try? AES.GCM.open(box, using: key, authenticating: Data(account.utf8)) else {
            return nil
        }
        return String(data: plain, encoding: .utf8)
    }

    private static func removeVaultEntry(account: String) {
        guard let dir = vaultDirectory() else { return }
        let url = entryURL(for: account, in: dir)
        try? FileManager.default.removeItem(at: url)
    }
}

enum SecurityPathGuard {

    static func safeSubpathURL(in baseDir: URL, relativePath: String) -> URL? {
        let trimmed = relativePath.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty,
              !trimmed.contains("\0"),
              !trimmed.contains("\\"),
              !trimmed.hasPrefix("/") else {
            return nil
        }
        let components = trimmed.split(separator: "/", omittingEmptySubsequences: false)
        guard !components.isEmpty else { return nil }
        for comp in components {
            if comp.isEmpty || comp == "." || comp == ".." {
                return nil
            }
        }
        let canonicalBase = baseDir.standardizedFileURL.resolvingSymlinksInPath()
        let basePrefix = canonicalBase.path.hasSuffix("/") ? canonicalBase.path : (canonicalBase.path + "/")
        let candidate = canonicalBase.appendingPathComponent(trimmed).standardizedFileURL.resolvingSymlinksInPath()
        guard candidate.path.hasPrefix(basePrefix) else { return nil }
        return candidate
    }

    static func safeFileName(_ raw: String, requiredExtension: String? = nil) -> String? {
        let name = (raw as NSString).lastPathComponent.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !name.isEmpty,
              name != ".",
              name != "..",
              !name.contains("\0"),
              !name.contains("/"),
              !name.contains("\\") else {
            return nil
        }
        if let ext = requiredExtension {
            guard name.lowercased().hasSuffix(".\(ext.lowercased())") else { return nil }
        }
        return name
    }

    static func allowedHTTPSURL(_ raw: String) -> URL? {
        let trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        guard let url = URL(string: trimmed),
              url.scheme?.lowercased() == "https",
              let host = url.host,
              !host.isEmpty else {
            return nil
        }
        return url
    }
}

enum SecurityScrubber {
    private static let patterns: [(regex: NSRegularExpression, template: String)] = {
        let defs: [(String, String)] = [

            ("(\"(?:pass|password|pword|strToken|sToken|token|access_token)\"\\s*:\\s*\")[^\"]*(\")", "$1[REDACTED]$2"),

            ("(<pword>)[^<]*(</pword>)", "$1[REDACTED]$2"),

            ("(?i)(\\b(?:password|pass|strToken|sToken|token)\\s*[=:]\\s*)([^\\s&;,\"'\\]\\}]+)", "$1[REDACTED]"),

            ("(?i)(%xt%(?:[^%\\s]*%)+login%)[^\\s]+", "$1[REDACTED]%")
        ]
        return defs.compactMap { pat, tmpl in
            guard let rx = try? NSRegularExpression(pattern: pat, options: []) else { return nil }
            return (rx, tmpl)
        }
    }()

    static func scrub(_ text: String, knownSecrets: [String] = []) -> String {
        var out = text
        for secret in knownSecrets where secret.count >= 3 {
            if out.contains(secret) {
                out = out.replacingOccurrences(of: secret, with: "[REDACTED]")
            }
        }
        for (rx, tmpl) in patterns {
            let range = NSRange(out.startIndex..<out.endIndex, in: out)
            out = rx.stringByReplacingMatches(in: out, options: [], range: range, withTemplate: tmpl)
        }
        return out
    }
}
