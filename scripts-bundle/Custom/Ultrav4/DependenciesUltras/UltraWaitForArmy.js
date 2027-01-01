// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/DependenciesUltras/UltraWaitForArmy.cs
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraWaitForArmy = globalThis.UltraWaitForArmy = class UltraWaitForArmy {
  constructor() {
    this.Bot = Bot;
    this.C = Core;
  }
  get _instance() { return __singleton("UltraWaitForArmy"); }
  set _instance(_v) {}
  get Instance() { return __singleton("UltraWaitForArmy"); }
  set Instance(_v) {}
  WaitForArmySkills(quantity, syncFilePath = "army_sync.sync", bufferTimeMs = 3000, tickMs = 500, timeoutMs = 0) {
    const __self = this;
    let ts = null;
    if (((Bot?.Map) == null)) {
      return;
    }
    function FindHome(path) {
      try {
        (path = Environment.ExpandEnvironmentVariables(path));
        let dir = Path.GetDirectoryName(path);
        if (((Path.IsPathRooted(path) && !(!(dir) || String(dir).trim().length === 0)) && Directory.Exists(dir))) {
          return path;
        }
        let baseDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua");
        let full = Path.Combine(baseDir, Path.GetFileName(path));
        Directory.CreateDirectory(baseDir);
        for (let attempt = 0; (attempt < 5); attempt++) {
          try {
            let fs = __singleton("FileStream");
            return full;
          } catch (_err) {
            ((__c => __c == null ? null : __c.Sleep(50))(Bot));
          }
        }
        return full;
      } catch (ex) {
        ((__c => __c == null ? null : __c.Log(`[WaitForArmySkills] Path resolution failed: ${ex.Message}`))(Bot));
        return Path.GetFullPath(path);
      }
    }
    function Slurp(path) {
      for (let i = 0; (i < 5); i++) {
        try {
          let fs = __singleton("FileStream");
          let sr = __singleton("StreamReader");
          return String(sr.ReadToEnd() || "").split(["\r", "\n"]);
        } catch (_err) {
          ((__c => __c == null ? null : __c.Sleep(50))(Bot));
        }
      }
      return Array.Empty();
    }
    function Yeet(path, lines) {
      for (let i = 0; (i < 15); i++) {
        try {
          File.WriteAllLines(path, lines);
          return;
        } catch (_err) {
          ((__c => __c == null ? null : __c.Sleep(50))(Bot));
        }
      }
    }
    function Poke(path, key, ready) {
      if ((!(key) || String(key).trim().length === 0)) {
        return;
      }
      let keyParts = String(key || "").split("|");
      if (((keyParts.length < 2) || (!(keyParts[0]) || String(keyParts[0]).trim().length === 0))) {
        return;
      }
      let username = keyParts[0];
      let className = keyParts[1];
      let lines = Array.from(Slurp(path) || []);
      lines.RemoveAll((l => String(l || "").toLowerCase().startsWith(String("|" || "").toLowerCase())));
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let entry = `${username}|${className}:${((ready ? 1 : 0))}:${now}`;
      let idx = lines.FindIndex((l => { let parts = String(l || "").split(":"); if ((parts.length < 1)) {   return false; } let existingKey = String(parts[0] || "").split("|"); return ((existingKey.length >= 1) && (existingKey[0] === username));  }));
      if ((idx >= 0)) {
        (lines[idx] = entry);
      } else {
        (lines.push(entry));
      }
      Yeet(path, Array.from(lines || []));
    }
    function HowMany(path) {
      let lines = Slurp(path);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let staleThreshold = 600;
      let valid = [];
      for (const line of __iter(lines)) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        let key = parts[0];
        let status = parts[1];
        if (!long.TryParse(parts[2], null)) {
          continue;
        }
        if (((now - ts) <= staleThreshold)) {
          (valid.push(line));
        }
      }
      if ((valid.length !== lines.length)) {
        Yeet(path, Array.from(valid || []));
      }
      return (valid || []).filter((l => (String(l || "").split(":")[1] === "1"))).length;
    }
    let syncFile = FindHome(syncFilePath);
    try {
      let dir = Path.GetDirectoryName(syncFile);
      if (!(!(dir) || String(dir).trim().length === 0)) {
        Directory.CreateDirectory(dir);
      }
      if (((!File.Exists(syncFile) || (((DateTime.UtcNow - File.GetLastWriteTimeUtc(syncFile))).TotalMinutes > 15)) || (Slurp(syncFile) || []).every((l => String(l || "").toLowerCase().endsWith(String(":1" || "").toLowerCase()))))) {
        File.WriteAllText(syncFile, "");
      }
    } catch (ex) {
      ((__c => __c == null ? null : __c.Log(`[WaitForArmySkills] Sync file setup failed: ${ex.Message}`))(Bot));
    }
    let me = String(`${(((__c => __c == null ? null : (__c.Player?.Username))(Bot)) ?? "Nobody")}|${(((__c => __c == null ? null : ((__c => __c == null ? null : (__c.CurrentClass?.Name))(__c.Player)))(Bot)) ?? "Peasant")}` || "").replaceAll(":", "-");
    let need = ((quantity === 0) ? 1 : (Math.Max(1, quantity) + 1));
    Poke(syncFile, me, false);
    let clock = Stopwatch.StartNew();
    let lastReady = -1;
    while (!Bot.ShouldStop()) {
      let ready = HowMany(syncFile);
      if ((ready !== lastReady)) {
        (lastReady = ready);
        ((__c => __c == null ? null : __c.Log(`[WaitForArmySkills] Ready: ${ready}/${need}`))(Bot));
      }
      if ((ready >= need)) {
        ((__c => __c == null ? null : __c.Log("[WaitForArmySkills] All members ready!"))(Bot));
        break;
      }
      Poke(syncFile, me, true);
      if (((timeoutMs > 0) && (clock.ElapsedMilliseconds >= timeoutMs))) {
        ((__c => __c == null ? null : __c.Log("[WaitForArmySkills] Timeout reached \u2014 continuing anyway."))(Bot));
        break;
      }
      ((__c => __c == null ? null : __c.Sleep(tickMs))(Bot));
    }
    if (((Bot?.ShouldExit) === true)) {
      try {
        File.WriteAllText(syncFile, "");
      } catch (_err) {
      }
      return;
    }
    let spam = DateTime.UtcNow.AddMilliseconds(2000);
    while ((!Bot.ShouldStop() && (DateTime.UtcNow < spam))) {
      Bot.Skills.UseSkill(3);
      ((__c => __c == null ? null : __c.Sleep(300))(Bot));
      ((__c => __c == null ? null : __c.Skills.UseSkill(2))(Bot));
      ((__c => __c == null ? null : __c.Sleep(300))(Bot));
      ((__c => __c == null ? null : __c.Skills.UseSkill(1))(Bot));
      ((__c => __c == null ? null : __c.Sleep(300))(Bot));
    }
  }
  NewWaitForArmy(quantity, syncFilePath = "army_sync.sync", tickMs = 500, staleThresholdSec = 0, useSkill = false) {
    const __self = this;
    let ts = null;
    if (((Bot?.Map) == null)) {
      return;
    }
    function FindHome(path) {
      try {
        (path = Environment.ExpandEnvironmentVariables(path));
        let dir = Path.GetDirectoryName(path);
        if (((Path.IsPathRooted(path) && !(!(dir) || String(dir).trim().length === 0)) && Directory.Exists(dir))) {
          return path;
        }
        let baseDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua");
        let full = Path.Combine(baseDir, Path.GetFileName(path));
        Directory.CreateDirectory(baseDir);
        for (let attempt = 0; (attempt < 5); attempt++) {
          try {
            let fs = __singleton("FileStream");
            return full;
          } catch (_err) {
            ((__c => __c == null ? null : __c.Sleep(50))(Bot));
          }
        }
        return full;
      } catch (ex) {
        ((__c => __c == null ? null : __c.Log(`[NewWaitForArmy] Path resolution failed: ${ex.Message}`))(Bot));
        return Path.GetFullPath(path);
      }
    }
    function Slurp(path) {
      for (let i = 0; (i < 5); i++) {
        try {
          let fs = __singleton("FileStream");
          let sr = __singleton("StreamReader");
          return String(sr.ReadToEnd() || "").split(["\r", "\n"]);
        } catch (_err) {
          ((__c => __c == null ? null : __c.Sleep(50))(Bot));
        }
      }
      return Array.Empty();
    }
    function Yeet(path, lines) {
      for (let i = 0; (i < 15); i++) {
        try {
          File.WriteAllLines(path, lines);
          return;
        } catch (_err) {
          ((__c => __c == null ? null : __c.Sleep(50))(Bot));
        }
      }
    }
    function Poke(path, key, ready) {
      if ((!(key) || String(key).trim().length === 0)) {
        return;
      }
      let keyParts = String(key || "").split("|");
      if (((keyParts.length < 2) || (!(keyParts[0]) || String(keyParts[0]).trim().length === 0))) {
        return;
      }
      let username = keyParts[0];
      let className = keyParts[1];
      let lines = Array.from(Slurp(path) || []);
      lines.RemoveAll((l => String(l || "").toLowerCase().startsWith(String("|" || "").toLowerCase())));
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let entry = `${username}|${className}:${((ready ? 1 : 0))}:${now}`;
      let idx = lines.FindIndex((l => { let parts = String(l || "").split(":"); if ((parts.length < 1)) {   return false; } let existingKey = String(parts[0] || "").split("|"); return ((existingKey.length >= 1) && (existingKey[0] === username));  }));
      if ((idx >= 0)) {
        (lines[idx] = entry);
      } else {
        (lines.push(entry));
      }
      Yeet(path, Array.from(lines || []));
    }
    function HowMany(path, staleSec) {
      let lines = Slurp(path);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let valid = [];
      for (const line of __iter(lines)) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        let key = parts[0];
        let status = parts[1];
        if (!long.TryParse(parts[2], null)) {
          continue;
        }
        if (((staleSec > 0) && ((now - ts) > staleSec))) {
          continue;
        }
        (valid.push(line));
      }
      if ((valid.length !== lines.length)) {
        Yeet(path, Array.from(valid || []));
      }
      return (valid || []).filter((l => (String(l || "").split(":")[1] === "1"))).length;
    }
    let syncFile = FindHome(syncFilePath);
    try {
      let dir = Path.GetDirectoryName(syncFile);
      if (!(!(dir) || String(dir).trim().length === 0)) {
        Directory.CreateDirectory(dir);
      }
      File.WriteAllText(syncFile, "");
    } catch (ex) {
      ((__c => __c == null ? null : __c.Log(`[NewWaitForArmy] Sync file setup failed: ${ex.Message}`))(Bot));
    }
    let me = String(`${(((__c => __c == null ? null : (__c.Player?.Username))(Bot)) ?? "Nobody")}|${(((__c => __c == null ? null : ((__c => __c == null ? null : (__c.CurrentClass?.Name))(__c.Player)))(Bot)) ?? "Peasant")}` || "").replaceAll(":", "-");
    let need = ((quantity === 0) ? 1 : (Math.Max(1, quantity) + 1));
    Poke(syncFile, me, true);
    let lastReady = -1;
    while (!Bot.ShouldStop()) {
      let ready = HowMany(syncFile, staleThresholdSec);
      if ((ready !== lastReady)) {
        (lastReady = ready);
        ((__c => __c == null ? null : __c.Log(`[NewWaitForArmy] Ready: ${ready}/${need}`))(Bot));
      }
      if ((ready >= need)) {
        ((__c => __c == null ? null : __c.Log("[NewWaitForArmy] All members ready!"))(Bot));
        break;
      }
      Poke(syncFile, me, true);
      ((__c => __c == null ? null : __c.Sleep(tickMs))(Bot));
    }
    if (((Bot?.ShouldExit) === true)) {
      try {
        File.WriteAllText(syncFile, "");
      } catch (_err) {
      }
      return;
    }
    let waitTill = DateTime.UtcNow.AddMilliseconds(2000);
    while ((!Bot.ShouldStop() && (DateTime.UtcNow < waitTill))) {
      if (useSkill) {
        Bot.Skills.UseSkill(3);
        ((__c => __c == null ? null : __c.Sleep(300))(Bot));
        ((__c => __c == null ? null : __c.Skills.UseSkill(2))(Bot));
        ((__c => __c == null ? null : __c.Sleep(300))(Bot));
        ((__c => __c == null ? null : __c.Skills.UseSkill(1))(Bot));
        ((__c => __c == null ? null : __c.Sleep(300))(Bot));
      } else {
        ((__c => __c == null ? null : __c.Sleep(500))(Bot));
      }
    }
  }
};

