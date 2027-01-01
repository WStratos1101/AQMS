// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/DependenciesUltras/CoreUltrav3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CheckType = globalThis.CheckType = { Bool: 1, Item: 2 };
var CoreUltrav3 = globalThis.CoreUltrav3 = class CoreUltrav3 {
  constructor() {
    this._chargeDetected = false;
    this._chargeSeq = 0;
    this.Bot = Bot;
    this.C = Core;
  }
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  Test() {
    return Bot.Log("NewCore interface OK!");
  }
  __ov_Taunt_0(className, target, mode, delayMs = 0, aura = null) {
    if (((!(className) || String(className).trim().length === 0) || (!(target) || String(target).trim().length === 0))) {
      return;
    }
    if (!Bot.Player.Alive()) {
      Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
    }
    if (!Bot.Inventory.IsEquipped(className)) {
      return;
    }
    Bot.Combat.Attack(target);
    if ((delayMs > 0)) {
      Bot.Sleep(delayMs);
    }
    switch (mode) {
      case "aura":
        if ((!(!(aura) || String(aura).trim().length === 0) && (Core.GetAuraSecondsRemaining(aura) < 1))) {
          Bot.Log("UseTaunt");
          this.UseTaunt();
        }
        break;
      case "charge":
        if (((!(!(aura) || String(aura).trim().length === 0) && this._chargeDetected) && !(Bot.Target.Auras || []).some((x => ((x != null) && (String(x.Name || "").toLowerCase() === String(aura || "").toLowerCase())))))) {
          this.UseTaunt();
        }
        break;
    }
  }
  __ov_Taunt_1(className, target, mode, delayMs = 0, aura = null) {
    if (((!(className) || String(className).trim().length === 0) || (target <= 0))) {
      return;
    }
    if (!Bot.Player.Alive()) {
      Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
    }
    if (!Bot.Inventory.IsEquipped(className)) {
      return;
    }
    Bot.Combat.Attack(target);
    if ((delayMs > 0)) {
      Bot.Sleep(delayMs);
    }
    switch (mode) {
      case "aura":
        if ((!(!(aura) || String(aura).trim().length === 0) && (Core.GetAuraSecondsRemaining(aura) < 1))) {
          Bot.Log("UseTaunt");
          this.UseTaunt();
        }
        break;
      case "charge":
        if ((this._chargeDetected && !(Bot.Target.Auras || []).some((x => ((x != null) && (x.Name === "Focus")))))) {
          this.UseTaunt();
        }
        break;
    }
  }
  Taunt(...__a) {
    const __n = __a.length;
    if (__n >= 3 && __n <= 5 && typeof __a[0] === "string") return this.__ov_Taunt_0(...__a);
    if (__n >= 3 && __n <= 5 && typeof __a[0] === "string") return this.__ov_Taunt_1(...__a);
    if (__n >= 3 && __n <= 5) return this.__ov_Taunt_0(...__a);
    if (__n >= 3 && __n <= 5) return this.__ov_Taunt_1(...__a);
    return this.__ov_Taunt_0(...__a);
  }
  KillWithPriority(primaryName, primaryMapId, priorityName1, priorityMapId1, priorityName2, priorityMapId2) {
    if ((!(primaryName) || String(primaryName).trim().length === 0)) {
      return;
    }
    if ((!(!(priorityName1) || String(priorityName1).trim().length === 0) && Core.IsAliveByMapId(priorityMapId1, priorityName1))) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
      }
      this.KillByMapId(priorityMapId1, priorityName1);
    } else {
      if ((!(!(priorityName2) || String(priorityName2).trim().length === 0) && Core.IsAliveByMapId(priorityMapId2, priorityName2))) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        }
        this.KillByMapId(priorityMapId2, priorityName2);
      } else {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        }
        this.KillByMapId(primaryMapId, primaryName);
      }
    }
    Bot.Sleep(Core.D1);
  }
  KillByMapId(mapId, name = null, id = null) {
    if (!Bot.Player.Alive()) {
      Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
    }
    if (Core.IsAliveByMapId(mapId, name, id)) {
      Bot.Combat.Attack(mapId);
      Bot.Sleep(250);
    }
  }
  MonsterAlive(name) {
    return ((((Bot.Player.Alive() || Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20))) && !(!(name) || String(name).trim().length === 0)) && (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((m => ((((__c => __c == null ? null : ((__c => __c == null ? null : __c.Equals(name, StringComparison.OrdinalIgnoreCase))(__c.Name)))(m)) === true) && (m.HP > 0)))))(__c.MapMonsters)))(Bot.Monsters)) === true));
  }
  UltraWardenTaunter() {
    let mob = "Ultra Warden";
    Bot.Combat.Attack(mob);
    let t = Bot.Player.Target;
    if ((t == null)) {
      return;
    }
    if ((t.HP <= 0)) {
      return;
    }
    if ((t.MaxHP <= 0)) {
      return;
    }
    let hp = t.HP;
    let max = t.MaxHP;
    let pct = ((hp * 100) / max);
    let band5 = (((pct / 5)) * 5);
    let key = "warden.bands";
    let seen = ((AppDomain.CurrentDomain.GetData(key)) ?? []);
    if (!(seen || []).includes(band5)) {
      let exactPct = (((hp / max)) * 100);
      (seen.push(band5));
      AppDomain.CurrentDomain.SetData(key, seen);
      while (((!Bot.ShouldStop() && this.MonsterAlive(mob)) && !(Bot.Target.Auras || []).some((a => ((a != null) && (a.Name === "Focus")))))) {
        Core.UsePotion();
      }
    }
    Bot.Sleep(150);
  }
  DrakathTaunter() {
    Bot.Combat.Attack("Champion Drakath");
    let dummy = Bot.Player.Target;
    if (((dummy == null) || (dummy.HP <= 0))) {
      return;
    }
    let bands = [90, 80, 70, 60, 50, 40, 30, 20, 10];
    let wiggle = 1.5;
    let lastBand = 2147483647;
    let oldPct = 100;
    let oldTicks = 0;
    let tmp = AppDomain.CurrentDomain.GetData("drakath.lastThreshold");
    if ((tmp != null)) {
      (lastBand = tmp);
    }
    (tmp = AppDomain.CurrentDomain.GetData("drakath.prevPercentage"));
    if ((tmp != null)) {
      (oldPct = tmp);
    }
    (tmp = AppDomain.CurrentDomain.GetData("drakath.lastFireTicks"));
    if ((tmp != null)) {
      (oldTicks = tmp);
    }
    let nowPct = Core.GetTargetHealthPercentage();
    let nowTicks = DateTime.UtcNow.Ticks;
    let cooledDown = (({}).TotalMilliseconds >= 1200);
    let triggered = false;
    let hitBand = 0;
    for (const band of __iter(bands)) {
      if ((band < lastBand)) {
        let hi = (band + wiggle);
        let lo = (band - wiggle);
        let wasHigh = (oldPct > hi);
        let inZone = ((nowPct >= lo) && (nowPct <= hi));
        if ((wasHigh && inZone)) {
          (triggered = true);
          (hitBand = band);
          break;
        }
      }
    }
    if ((cooledDown && triggered)) {
      AppDomain.CurrentDomain.SetData("drakath.lastThreshold", hitBand);
      AppDomain.CurrentDomain.SetData("drakath.lastFireTicks", nowTicks);
      let giveUp = DateTime.UtcNow.AddMilliseconds(3000);
      while ((!Bot.ShouldStop() && (DateTime.UtcNow < giveUp))) {
        if (!Bot.Player.HasTarget) {
          Bot.Combat.Attack("Champion Drakath");
        }
        this.UseTaunt();
        if (!Bot.Player.HasTarget) {
          Bot.Combat.Attack("Champion Drakath");
        }
        if ((Bot.Target.Auras || []).some((a => ((a != null) && (a.Name === "Focus"))))) {
          break;
        }
        Bot.Sleep(120);
      }
    }
    AppDomain.CurrentDomain.SetData("drakath.prevPercentage", nowPct);
    Bot.Sleep(120);
  }
  WaitForArmy(quantity, syncFilePath = "army_sync.sync", bufferTimeMs = 3000, tickMs = 500, timeoutMs = 0) {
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
        ((__c => __c == null ? null : __c.Log(`[WaitForArmy] Path resolution failed: ${ex.Message}`))(Bot));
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
      let lines = [];
      lines.RemoveAll((l => String(l || "").toLowerCase().startsWith(String("|" || "").toLowerCase())));
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let entry = `${username}|${className}:${((ready ? 1 : 0))}:${now}`;
      let idx = lines.FindIndex((l => { let parts = String(l || "").split(":"); if ((parts.length < 1)) {   return false; } let existingKey = String(parts[0] || "").split("|"); return ((existingKey.length >= 1) && (existingKey[0] === username));  }));
      if ((idx >= 0)) {
        (lines[idx] = entry);
      } else {
        (lines.push(entry));
      }
      Yeet(path, []);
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
        Yeet(path, []);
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
      ((__c => __c == null ? null : __c.Log(`[WaitForArmy] Sync file setup failed: ${ex.Message}`))(Bot));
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
        ((__c => __c == null ? null : __c.Log(`[WaitForArmy] Ready: ${ready}/${need}`))(Bot));
      }
      if ((ready >= need)) {
        ((__c => __c == null ? null : __c.Log("[WaitForArmy] All members ready!"))(Bot));
        break;
      }
      Poke(syncFile, me, true);
      if (((timeoutMs > 0) && (clock.ElapsedMilliseconds >= timeoutMs))) {
        ((__c => __c == null ? null : __c.Log("[WaitForArmy] Timeout reached \u2014 continuing anyway."))(Bot));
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
    ((__c => __c == null ? null : __c.Sleep(bufferTimeMs))(Bot));
    try {
      File.WriteAllText(syncFile, "");
    } catch (_err) {
    }
  }
  CheckArmyProgress(itemName, targetQuantity, isTemp, syncFilePath = "army_sync.sync") {
    let current = null;
    let target = null;
    let ts = null;
    if (!Bot.Player.Alive()) {
      Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
    }
    let syncFile = this.ResolveSyncPath(syncFilePath);
    let myKey = String(`${Bot.Player.Username()}|${((Bot.Player.CurrentClass?.Name) ?? "Peasant")}` || "").replaceAll(":", "-");
    let myQty = (isTemp ? ((((__c => __c == null ? null : ((__c => __c == null ? null : __c.GetQuantity(itemName))(__c.TempInv)))(Bot)) ?? 0)) : ((((__c => __c == null ? null : ((__c => __c == null ? null : __c.GetQuantity(itemName))(__c.Inventory)))(Bot)) ?? 0)));
    this.UpdateEntry(syncFile, myKey, `${myQty}:${targetQuantity}:${((isTemp ? "TEMP" : "INV"))}`);
    let lines = this.ReadLines(syncFile);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let staleThreshold = 600;
    let activeMembers = 0;
    let completedMembers = 0;
    for (const line of __iter(lines)) {
      let parts = String(line || "").split(":");
      if ((parts.length < 5)) {
        continue;
      }
      if (!int.TryParse(parts[1], null)) {
        continue;
      }
      if (!int.TryParse(parts[2], null)) {
        continue;
      }
      if (!long.TryParse(parts[4], null)) {
        continue;
      }
      if (((now - ts) > staleThreshold)) {
        continue;
      }
      activeMembers++;
      if ((current >= target)) {
        completedMembers++;
      }
    }
    return ((activeMembers > 0) && (completedMembers === activeMembers));
  }
  CheckArmyProgressBool(condition, syncFilePath = "army_sync.sync", minMembers = 1) {
    let status = null;
    let ts = null;
    if (!Bot.Player.Alive()) {
      if (!(!(Bot.Player.Username()) || String(Bot.Player.Username()).trim().length === 0)) {
        let deadKey = String(`${Bot.Player.Username()}|PlaceHolder` || "").replaceAll(":", "-");
        this.UpdateEntry(this.ResolveSyncPath(syncFilePath), deadKey, "0");
      }
      Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
    }
    if ((!(Bot.Player.Username()) || String(Bot.Player.Username()).trim().length === 0)) {
      Bot.Wait.ForTrue((() => !(!(Bot.Player.Username()) || String(Bot.Player.Username()).trim().length === 0)), 20);
    }
    let username = Bot.Player.Username();
    let className = (Bot.Player.CurrentClass?.Name);
    if (((!(username) || String(username).trim().length === 0) || (!(className) || String(className).trim().length === 0))) {
      return false;
    }
    let syncFile = this.ResolveSyncPath(syncFilePath);
    let myKey = String(`${username}|${className}` || "").replaceAll(":", "-");
    let myCondition = condition();
    this.UpdateEntry(syncFile, myKey, (myCondition ? "1" : "0"));
    let lines = this.ReadLines(syncFile);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let staleThreshold = 600;
    let activeMembers = 0;
    let completedMembers = 0;
    for (const line of __iter(lines)) {
      let parts = String(line || "").split(":");
      if ((parts.length < 3)) {
        continue;
      }
      let keyParts = String(parts[0] || "").split("|");
      if (((keyParts.length < 1) || (!(keyParts[0]) || String(keyParts[0]).trim().length === 0))) {
        continue;
      }
      if (!int.TryParse(parts[1], null)) {
        continue;
      }
      if (!long.TryParse(parts[2], null)) {
        continue;
      }
      if (((now - ts) > staleThreshold)) {
        continue;
      }
      activeMembers++;
      if ((status === 1)) {
        completedMembers++;
      }
    }
    let required = Math.Max(1, minMembers);
    return ((activeMembers >= required) && (completedMembers === activeMembers));
  }
  ClearSyncFile(filePath) {
    let mutex = this.GetSyncMutex(filePath);
    let acquired = this.AcquireSyncMutex(mutex, filePath);
    if (!acquired) {
      return;
    }
    try {
      for (let attempt = 0; (attempt < 50); attempt++) {
        try {
          if (!File.Exists(filePath)) {
            let fs = __singleton("FileStream");
            ((__c => __c == null ? null : __c.Log(`[ArmySync] Created fresh sync file: ${filePath}`))(Bot));
            return;
          }
          let fi = __singleton("FileInfo");
          if ((fi.length === 0)) {
            ((__c => __c == null ? null : __c.Log("[ArmySync] Sync file already empty \u2014 no action needed."))(Bot));
            return;
          }
          File.SetAttributes(filePath, FileAttributes.Normal);
          let fs = __singleton("FileStream");
          fs.SetLength(0);
          ((__c => __c == null ? null : __c.Log("[ArmySync] Sync file cleared."))(Bot));
          return;
        } catch (_err) {
          ((__c => __c == null ? null : __c.Sleep((100 + ((attempt * 20)))))(Bot));
        }
      }
      ((__c => __c == null ? null : __c.Log(`[ArmySync] Failed to clear sync file after retries: ${filePath}`))(Bot));
    } finally {
      mutex.ReleaseMutex();
    }
  }
  ResolveSyncPath(path) {
    let baseDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua", "Options");
    let fileName = "";
    try {
      let expanded = Environment.ExpandEnvironmentVariables(path);
      (fileName = Path.GetFileName(expanded));
    } catch (_err) {
      (fileName = null);
    }
    if ((!(fileName) || String(fileName).trim().length === 0)) {
      (fileName = "army_sync.sync");
    }
    try {
      if (!Directory.Exists(baseDir)) {
        Directory.CreateDirectory(baseDir);
      }
    } catch (_err) {
    }
    let final = Path.Combine(baseDir, fileName);
    for (let i = 0; (i < 10); i++) {
      try {
        if (!File.Exists(final)) {
          let fs = __singleton("FileStream");
        }
        return final;
      } catch (_err) {
        ((__c => __c == null ? null : __c.Sleep(50))(Bot));
      }
    }
    return final;
  }
  ReadLines(path) {
    for (let i = 0; (i < 12); i++) {
      try {
        let fs = __singleton("FileStream");
        let sr = __singleton("StreamReader");
        let raw = sr.ReadToEnd();
        return String(raw || "").split(["\r", "\n"]);
      } catch (_err) {
        ((__c => __c == null ? null : __c.Sleep(50))(Bot));
      }
    }
    return Array.Empty();
  }
  UpdateEntry(path, key, payload) {
    if ((!(key) || String(key).trim().length === 0)) {
      return;
    }
    let mutex = this.GetSyncMutex(path);
    let acquired = this.AcquireSyncMutex(mutex, path);
    if (!acquired) {
      return;
    }
    try {
      this.CleanupOrphanedTempFiles(path);
      let rng = new Random();
      for (let attempt = 0; (attempt < 50); attempt++) {
        try {
          let lines = [];
          if (File.Exists(path)) {
            let fs = __singleton("FileStream");
            let reader = __singleton("StreamReader");
            let line = null;
            while ((((line = reader.ReadLine())) != null)) {
              if (!(!(line) || String(line).trim().length === 0)) {
                (lines.push(line));
              }
            }
          }
          let stamp = String(DateTimeOffset.UtcNow.ToUnixTimeSeconds());
          let entry = `${key}:${payload}:${stamp}`;
          let idx = lines.FindIndex((l => { let parts = String(l || "").split(":"); return ((parts.length > 0) && parts[0].Equals(key, StringComparison.OrdinalIgnoreCase));  }));
          if ((idx >= 0)) {
            (lines[idx] = entry);
          } else {
            (lines.push(entry));
          }
          let tempPath = ((path + ".tmp") + (String(Guid.NewGuid()) || []).slice(0, 6));
          let fs = __singleton("FileStream");
          let writer = __singleton("StreamWriter");
          for (const line of __iter(lines)) {
            writer.WriteLine(line);
          }
          if (File.Exists(path)) {
            File.SetAttributes(path, FileAttributes.Normal);
            String(File || "").replaceAll(tempPath, path);
          } else {
            File.Move(tempPath, path);
          }
          return;
        } catch (_err) {
          ((__c => __c == null ? null : __c.Sleep(((100 + ((attempt * 20))) + rng.Next(0, 50))))(Bot));
        }
      }
      ((__c => __c == null ? null : __c.Log(`[ArmySync] Failed to update ${path} after retries`))(Bot));
    } finally {
      mutex.ReleaseMutex();
    }
  }
  GetSyncMutex(path) {
    let mutexName = ("Global\\SkuaSync_" + String(String(Convert.ToBase64String(System.Security.Cryptography.MD5.HashData(System.Text.Encoding.UTF8.GetBytes(path))) || "").replaceAll("/", "_") || "").replaceAll("\u002B", "_"));
    return __singleton("Mutex");
  }
  AcquireSyncMutex(mutex, path) {
    try {
      return mutex.WaitOne(TimeSpan.FromSeconds(5));
    } catch (_err) {
      ((__c => __c == null ? null : __c.Log(`[ArmySync] Recovered abandoned lock on ${path}`))(Bot));
      return true;
    }
  }
  CleanupOrphanedTempFiles(path) {
    try {
      let dir = Path.GetDirectoryName(path);
      let fileName = Path.GetFileName(path);
      if (((!(dir) || String(dir).trim().length === 0) || !Directory.Exists(dir))) {
        return;
      }
      for (const tempFile of __iter(Directory.GetFiles(dir, (fileName + ".tmp*")))) {
        try {
          let age = (DateTime.UtcNow - File.GetLastWriteTimeUtc(tempFile));
          if ((age > TimeSpan.FromMinutes(2))) {
            File.Delete(tempFile);
          }
        } catch (_err) {
        }
      }
    } catch (_err) {
    }
  }
  __ov_EquipClassSync_0(classSlots, armySize, syncFilePath = "class_assign.sync", allowDuplicates = false, preferredUsernameAssignments = null) {
    const __self = this;
    let ts = null;
    let userClasses = null;
    let myClass = null;
    if ((((classSlots == null) || (classSlots.length === 0)) || (armySize < 1))) {
      return "";
    }
    let syncFile = this.ResolveSyncPath(syncFilePath);
    try {
      if ((File.Exists(syncFile) && (((DateTime.UtcNow - File.GetLastWriteTimeUtc(syncFile))).TotalMinutes > 15))) {
        File.WriteAllText(syncFile, "");
      }
    } catch (_err) {
    }
    let allNeeded = [];
    for (const slot of __iter(classSlots)) {
      for (const cls of __iter(slot)) {
        (allNeeded.push(cls));
      }
    }
    let myClasses = [];
    for (const cls of __iter(allNeeded)) {
      if (this.C.CheckInventory(cls, true)) {
        (myClasses.push(cls));
      }
    }
    let username = Bot.Player.Username();
    let payload = (myClasses || []).join(",");
    this.UpdateEntry(syncFile, username, payload);
    ((__c => __c == null ? null : __c.Log(("[EquipClassSync] Account owns: " + (((myClasses.length > 0) ? payload : "NONE of the needed classes")))))(Bot));
    function FormatAccountName(user) {
      let lines = __self.ReadLines(syncFile);
      let users = Array.from((((lines || []).map((l => String(l || "").split(":"))) || []).filter((parts => (parts.length > 0))) || []).map((parts => parts[0])).Distinct(StringComparer.OrdinalIgnoreCase).OrderBy((u => u), StringComparer.OrdinalIgnoreCase) || []);
      for (let i = 0; (i < users.length); i++) {
        if ((String(users[i] || "").toLowerCase() === String(user || "").toLowerCase())) {
          return `Account-${(i + 1)}`;
        }
      }
      return user;
    }
    let staleThreshold = 600;
    let lastCount = -1;
    while (!Bot.ShouldStop()) {
      let lines = this.ReadLines(syncFile);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let validCount = 0;
      for (const line of __iter(lines)) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        if (!long.TryParse(parts[(parts.length - 1)], null)) {
          continue;
        }
        if (((now - ts) <= staleThreshold)) {
          validCount++;
        }
      }
      if ((validCount !== lastCount)) {
        (lastCount = validCount);
        ((__c => __c == null ? null : __c.Log(`[EquipClassSync] Registered: ${validCount}/${armySize}`))(Bot));
      }
      if ((validCount >= armySize)) {
        break;
      }
      this.UpdateEntry(syncFile, username, payload);
      ((__c => __c == null ? null : __c.Sleep(500))(Bot));
    }
    if (((Bot?.ShouldExit) === true)) {
      return "";
    }
    let readyPayload = `READY|${(myClasses || []).join(",")}`;
    this.UpdateEntry(syncFile, username, readyPayload);
    ((__c => __c == null ? null : __c.Log(`[EquipClassSync] ${FormatAccountName(username)} marked READY, waiting for all...`))(Bot));
    while (!Bot.ShouldStop()) {
      let lines = this.ReadLines(syncFile);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let readyCount = 0;
      for (const line of __iter(lines)) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        if (!String(parts[1] || "").toLowerCase().startsWith(String("READY|" || "").toLowerCase())) {
          continue;
        }
        if (!long.TryParse(parts[(parts.length - 1)], null)) {
          continue;
        }
        if (((now - ts) <= staleThreshold)) {
          readyCount++;
        }
      }
      if ((readyCount >= armySize)) {
        ((__c => __c == null ? null : __c.Log(`[EquipClassSync] All ${readyCount} clients READY. Reading final state...`))(Bot));
        break;
      }
      ((__c => __c == null ? null : __c.Sleep(300))(Bot));
    }
    if (((Bot?.ShouldExit) === true)) {
      return "";
    }
    ((__c => __c == null ? null : __c.Sleep(500))(Bot));
    let playerClasses = ({});
    {
      let lines = this.ReadLines(syncFile);
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      for (const line of __iter(lines)) {
        let parts = String(line || "").split(":");
        if ((parts.length < 3)) {
          continue;
        }
        let playerName = parts[0];
        let payloadPart = parts[1];
        if (!long.TryParse(parts[(parts.length - 1)], null)) {
          continue;
        }
        if (((now - ts) > staleThreshold)) {
          continue;
        }
        let classListStr = payloadPart;
        if (String(payloadPart || "").toLowerCase().startsWith(String("READY|" || "").toLowerCase())) {
          (classListStr = payloadPart.Substring(6));
        }
        (playerClasses[playerName] = []);
      }
    }
    ((__c => __c == null ? null : __c.Log(`[EquipClassSync] ${playerClasses.length} player(s) registered. Assigning classes...`))(Bot));
    let classMaxCount = ({});
    if (allowDuplicates) {
      for (const slot of __iter(classSlots)) {
        for (const cls of __iter(slot)) {
          if (!classMaxCount.ContainsKey(cls)) {
            (classMaxCount[cls] = 0);
          }
          classMaxCount[cls]++;
        }
      }
    }
    let assignments = ({});
    let assignedPlayers = [];
    let classUsedCount = ({});
    let filledSlots = [];
    if (((preferredUsernameAssignments != null) && (preferredUsernameAssignments.length > 0))) {
      for (const kvp of __iter(preferredUsernameAssignments)) {
        let preferredUser = String(kvp.Key || "").trim();
        let preferredClass = String(kvp.Value || "").trim();
        if (((!(preferredUser) || String(preferredUser).trim().length === 0) || (!(preferredClass) || String(preferredClass).trim().length === 0))) {
          continue;
        }
        if (!playerClasses.TryGetValue(preferredUser, null)) {
          ((__c => __c == null ? null : __c.Log(`[EquipClassSync] Preferred assignment requested for '${preferredUser}' but that user is not registered.`))(Bot));
          continue;
        }
        if (!(userClasses || []).some((c => c.Equals(preferredClass, StringComparison.OrdinalIgnoreCase)))) {
          ((__c => __c == null ? null : __c.Log(`[EquipClassSync] Preferred assignment for '${preferredUser}' cannot be honored because they do not own '${preferredClass}'.`))(Bot));
          continue;
        }
        for (let s = 0; (s < classSlots.length); s++) {
          if ((filledSlots || []).includes(s)) {
            continue;
          }
          if (!(classSlots[s] || []).some((c => c.Equals(preferredClass, StringComparison.OrdinalIgnoreCase)))) {
            continue;
          }
          let used = classUsedCount.GetValueOrDefault(preferredClass, 0);
          if ((!allowDuplicates && (used >= 1))) {
            continue;
          }
          if (allowDuplicates) {
            let max = classMaxCount.GetValueOrDefault(preferredClass, 0);
            if ((used >= max)) {
              continue;
            }
          }
          (assignments[preferredUser] = preferredClass);
          (assignedPlayers.push(preferredUser));
          (classUsedCount[preferredClass] = (used + 1));
          (filledSlots.push(s));
          ((__c => __c == null ? null : __c.Log(`[EquipClassSync] Preferred slot ${s} > ${FormatAccountName(preferredUser)} (${preferredClass})`))(Bot));
          break;
        }
      }
    }
    let sortedPlayers = [];
    for (let s = 0; (s < classSlots.length); s++) {
      if ((filledSlots || []).includes(s)) {
        continue;
      }
      let filled = false;
      for (const acceptedClass of __iter(classSlots[s])) {
        let used = classUsedCount.GetValueOrDefault(acceptedClass, 0);
        if (allowDuplicates) {
          let max = classMaxCount.GetValueOrDefault(acceptedClass, 0);
          if ((used >= max)) {
            continue;
          }
        } else {
          if ((used >= 1)) {
            continue;
          }
        }
        let candidates = [];
        if ((candidates.length === 0)) {
          continue;
        }
        let best = ((candidates.OrderBy((p => { let canFill = 0; for (let s2 = 0; (s2 < classSlots.length); s2++) {   if ((filledSlots || []).includes(s2)) {     continue;   }   if ((classSlots[s2] || []).some((c => (playerClasses[p] || []).some((pc => pc.Equals(c, StringComparison.OrdinalIgnoreCase)))))) {     canFill++;   } } return canFill;  })).ThenBy((p => p), StringComparer.OrdinalIgnoreCase) || [])[0] ?? null);
        (assignments[best] = acceptedClass);
        (assignedPlayers.push(best));
        (classUsedCount[acceptedClass] = (used + 1));
        (filledSlots.push(s));
        ((__c => __c == null ? null : __c.Log(`[EquipClassSync] Slot ${s} > ${FormatAccountName(best)} (${acceptedClass})`))(Bot));
        (filled = true);
        break;
      }
      if (!filled) {
        ((__c => __c == null ? null : __c.Log(`[EquipClassSync] WARNING: No candidate for slot ${s} (${(classSlots[s] || []).join("/")})!`))(Bot));
      }
    }
    if ((!assignments.TryGetValue(username, null) || (!(myClass) || String(myClass).trim().length === 0))) {
      this.C.Logger(`[EquipClassSync] ${FormatAccountName(username)} was not assigned any class! Check that all of your accounts own the required classes.`, "EquipClassSync", true, true);
      return "";
    }
    ((__c => __c == null ? null : __c.Log(`[EquipClassSync] - Equipping: ${myClass}`))(Bot));
    this.C.Equip(myClass);
    ((__c => __c == null ? null : __c.Sleep(1000))(Bot));
    try {
      File.WriteAllText(syncFile, "");
    } catch (_err) {
    }
    return myClass;
  }
  __ov_EquipClassSync_1(classes, armySize, syncFilePath = "class_assign.sync", allowDuplicates = false) {
    let wrapped = [];
    for (let i = 0; (i < classes.length); i++) {
      (wrapped[i] = [classes[i]]);
    }
    return this.EquipClassSync(wrapped, armySize, syncFilePath, allowDuplicates);
  }
  EquipClassSync(...__a) {
    const __n = __a.length;
    if (__n >= 2 && __n <= 4 && Array.isArray(__a[0])) return this.__ov_EquipClassSync_1(...__a);
    if (__n >= 2 && __n <= 5 && Array.isArray(__a[0])) return this.__ov_EquipClassSync_0(...__a);
    if (__n >= 2 && __n <= 4) return this.__ov_EquipClassSync_1(...__a);
    if (__n >= 2 && __n <= 5) return this.__ov_EquipClassSync_0(...__a);
    return this.__ov_EquipClassSync_0(...__a);
  }
  GetScrollOfEnrage() {
    let desiredCount = 200;
    if (!Core.Faction("SpellCrafting", 5)) {
      return;
    }
    let parchment = "Mystic Parchment";
    let ink = "Zealous Ink";
    let scroll = "Scroll of Enrage";
    while (!this.C.CheckInventory(scroll, desiredCount)) {
      Core.ForItem("Undead Infantry", "underworld", parchment, 2);
      Core.BuyItem(ink, 549, "dragonrune", 5, false);
      Core.Join("spellcraft");
      Bot.Drops.Add(scroll);
      Bot.Send.Packet("%xt%zm%crafting%1%spellOnStart%7%1555%Spell%");
      Bot.Sleep(5000);
      Bot.Send.Packet("%xt%zm%crafting%1%spellComplete%7%2330%Enrage%");
      Core.WaitForDrop(scroll, 10000);
      Core.Pickup(scroll);
      Bot.Drops.Remove(scroll);
      if (Bot.ShouldStop()) {
        break;
      }
    }
    Core.EquipEnrage();
  }
  __ov_UseTaunt_0() {
    if (!Bot.Player.Alive()) {
      Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
    }
    while ((!Bot.ShouldStop() && !(Bot.Target.Auras || []).some((a => ((a != null) && (a.Name === "Focus")))))) {
      Core.Cast(5);
      Bot.Sleep(100);
    }
  }
  __ov_UseTaunt_1(target) {
    Bot.Combat.Attack(target);
    Bot.Sleep(200);
    while ((!Bot.ShouldStop() && !(Bot.Target.Auras || []).some((a => ((a != null) && (a.Name === "Focus")))))) {
      Core.Cast(5);
      Bot.Sleep(200);
    }
  }
  UseTaunt(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 1 && typeof __a[0] === "number") return this.__ov_UseTaunt_1(...__a);
    if (__n >= 0 && __n <= 0) return this.__ov_UseTaunt_0(...__a);
    if (__n >= 1 && __n <= 1) return this.__ov_UseTaunt_1(...__a);
    return this.__ov_UseTaunt_1(...__a);
  }
  GetScrollOfDecay() {
    if (!Core.Faction("SpellCrafting", 5)) {
      return;
    }
    let parchment = "Mystic Parchment";
    let ink = "Zealous Ink";
    let scroll = "Scroll of Decay";
    while (!this.C.CheckInventory(scroll, 20)) {
      Core.ForItem("Undead Infantry", "underworld", parchment, 2);
      Core.BuyItem(ink, 549, "dragonrune", 5, false);
      Core.Join("spellcraft");
      Bot.Drops.Add(scroll);
      Bot.Send.Packet("%xt%zm%crafting%1%spellOnStart%7%1555%Spell%");
      Bot.Sleep(5000);
      Bot.Send.Packet("%xt%zm%crafting%1%spellComplete%7%2331%Decay%");
      Core.WaitForDrop(scroll, 5000);
      Core.Pickup(scroll);
    }
    Core.EquipConsumable(scroll);
  }
  GetDivineElixir() {
    Core.ForItem("Xavier Lionfang", "poisonforest", "Divine Elixir");
    Core.EquipConsumable("Divine Elixir");
    Core.UsePotion();
  }
  JoinHouse() {
    const __self = this;
    if ((Bot.Player.InCombat() || Bot.Player.HasTarget)) {
      this.C.JumpWait();
    }
    try {
      if ((Bot.House.Items || []).some((h => h.Equipped))) {
        let toSend = null;
        function modifyPacket(packet) {
          try {
            let type = packet["params"].type;
            let data = packet["params"].dataObj;
            if (((type === "json") && (!(data.houseData == null)))) {
              (toSend = String(packet));
            }
          } catch (_err) {
          }
        }
        (Bot.Events.ExtensionPacketReceived += modifyPacket);
        Bot.Send.Packet(`%xt%zm%house%1%${Bot.Player.Username()}%`);
        if (Bot.Wait.ForTrue((() => (toSend != null)), 20)) {
          Bot.Send.ClientPacket(toSend, "json");
        }
        Bot.Wait.ForMapLoad("house");
        (Bot.Events.ExtensionPacketReceived -= modifyPacket);
        for (let i = 0; (i < 7); i++) {
          Bot.Send.ClientServer(" ", "");
        }
        if (!(String(Bot.Map.Name() || "").toLowerCase() === String("house" || "").toLowerCase())) {
          for (let attempt = 0; ((attempt < 3) && !(String(Bot.Map.Name() || "").toLowerCase() === String("house" || "").toLowerCase())); attempt++) {
            Bot.Sleep(1000);
            this.C.JumpWait();
            (toSend = null);
            (Bot.Events.ExtensionPacketReceived += modifyPacket);
            Bot.Send.Packet(`%xt%zm%house%1%${Bot.Player.Username()}%`);
            if (Bot.Wait.ForTrue((() => (toSend != null)), 20)) {
              Bot.Send.ClientPacket(toSend, "json");
            }
            Bot.Wait.ForMapLoad("house");
            (Bot.Events.ExtensionPacketReceived -= modifyPacket);
            for (let i = 0; (i < 7); i++) {
              Bot.Send.ClientServer(" ", "");
            }
          }
        }
        if (!(String(Bot.Map.Name() || "").toLowerCase() === String("house" || "").toLowerCase())) {
          this.C.Logger("[CoreUltra] House join did not succeed after retries. Staying in current map.");
        }
      } else {
        this.C.Logger("[CoreUltra] No house available, falling back to Yulgar.");
        this.C.Join("yulgar-100000");
      }
    } catch (ex) {
      this.C.Logger(`[CoreUltra] JoinHouse failed: ${ex.Message}. Falling back to Yulgar.`);
      this.C.Join("yulgar-100000");
    }
  }
  UseAlchemyPotions(names) {
    const __self = this;
    if ((names.length === 0)) {
      return;
    }
    function Aura(x) {
      return ((x === "Might Tonic") ? "Might" : ((x === "Sage Tonic") ? "Sage" : x));
    }
    let seen = [];
    for (const raw of __iter(names)) {
      if ((!(raw) || String(raw).trim().length === 0)) {
        continue;
      }
      if (!(seen.push(raw))) {
        continue;
      }
      let aura = Aura(raw);
      if ((Bot.Self.Auras || []).some((a => ((a != null) && (a.Name === aura))))) {
        Core.Log("POTION", `🟢 Already on: ${aura}`);
        continue;
      }
      Core.Log("POTION", `🧪 Queueing: ${raw} (${aura})`);
      this.BuyAlchemyPotion(raw);
      for (let tries = 0; (((tries < 3) && !(Bot.Self.Auras || []).some((a => ((a != null) && (a.Name === aura))))) && !Bot.ShouldStop()); tries++) {
        Core.EquipConsumable(raw);
        if (Bot.Inventory.IsEquipped(raw)) {
          Core.UsePotion();
          let t0 = Environment.TickCount64;
          while (((!Bot.ShouldStop() && !(Bot.Self.Auras || []).some((a => (a.Name === aura)))) && ((Environment.TickCount64 - t0) < 1500))) {
            Bot.Sleep(50);
          }
        } else {
          Bot.Sleep(200);
        }
      }
      if ((Bot.Self.Auras || []).some((a => (a.Name === aura)))) {
        Core.Log("POTION", `✅ Applied: ${aura}`);
      } else {
        Core.Log("POTION", `❌ Nope: ${raw} (${aura})`);
      }
    }
  }
  BuyAlchemyPotion(n) {
    const __self = this;
    if (((!(n) || String(n).trim().length === 0) || this.C.CheckInventory(n))) {
      if (!(!(n) || String(n).trim().length === 0)) {
        Core.Log("POTION", `🧴 Have: ${n}`);
      }
      return;
    }
    let shop = 2036;
    let map = "alchemyacademy";
    let voucher = "Gold Voucher 500k";
    function NeedV(want) {
      let miss = Math.Max(0, (want - Bot.Inventory.GetQuantity(voucher)));
      if ((miss > 0)) {
        Core.Log("POTION", `💰 Need ${miss}× ${voucher}`);
        Core.BuyItem(voucher, shop, map, miss);
      }
    }
    function Grab(count) {
      Core.Log("POTION", `🛒 ${n} ×${count}`);
      Core.BuyItem(n, shop, map, count, false);
    }
    switch (n) {
      case "Might Tonic":
        if (!Core.Faction("Alchemy", 8)) {
          Core.Log("POTION", "\u26D4 Alchemy rep 8 required");
          return;
        }
        NeedV(2);
        Grab(10);
        break;
      case "Sage Tonic":
        if (!Core.Faction("Alchemy", 8)) {
          Core.Log("POTION", "\u26D4 Alchemy rep 8 required");
          return;
        }
        NeedV(2);
        Grab(10);
        break;
      case "Potent Malevolence Elixir":
        NeedV(4);
        Grab(8);
        break;
      case "Potent Battle Elixir":
        NeedV(4);
        Grab(8);
        break;
      case "Potent Honor Potion":
        if (!Core.Faction("Good", 10)) {
          Core.Log("POTION", "\u26D4 Good rep 10 required");
          return;
        }
        NeedV(1);
        Grab(5);
        break;
      default:
        Core.Log("POTION", `❓ Unknown: ${n}`);
        return;
    }
  }
  GetBestTonicPotion() {
    let str = Core.GetStatValue("STR");
    let intel = Core.GetStatValue("INT");
    let pick = ((str > intel) ? "Might Tonic" : "Sage Tonic");
    Core.Log("Potion", `🧪 Tonic → ${pick} (STR ${str}, INT ${intel})`);
    return pick;
  }
  GetBestElixirPotion() {
    let str = Core.GetStatValue("STR");
    let intel = Core.GetStatValue("INT");
    let pick = ((str > intel) ? "Potent Battle Elixir" : "Potent Malevolence Elixir");
    Core.Log("Potion", `🧪 Elixir → ${pick} (STR ${str}, INT ${intel})`);
    return pick;
  }
  GenericChargeListener(packet) {
    try {
      if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.type)))(__c["params"])))(packet)) !== "json")) {
        return;
      }
      let data = packet["params"].dataObj;
      if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "ct")) {
        return;
      }
      let anims = (data?.anims);
      if ((anims == null)) {
        return;
      }
      for (const anim of __iter(anims)) {
        if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : __c.Equals("Charge", StringComparison.OrdinalIgnoreCase))(String(__c))))(__c.animStr)))((anim))) === true)) {
          (this._chargeDetected = true);
          let mySeq = Interlocked.Increment(this._chargeSeq);
          Task.Delay(3000);
          if ((mySeq === this._chargeSeq)) {
            (this._chargeDetected = false);
          }
          break;
        }
      }
    } catch (_err) {
    }
  }
  Enhancements() {
    let playerName = (Bot.Player?.Username);
    if ((!(playerName) || String(playerName).trim().length === 0)) {
      this.C.Logger("[ERROR] Unable to determine player name.", true);
      return;
    }
    let acceptableDPSClasses = ["Legion Revenant", "Chrono ShadowSlayer", "Lich", "Archfiend", "Quantum Chronomancer", "Hollowborn Vindicator", "Arachnomancer", "Infinity Knight", "Verus DoomKnight", "King\u0027s Echo", "Phantom Chronomancer", "Great Thief"];
    let weaponItem = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c || []).find((x => (((x?.Equipped) === true) && (this.Adv.WeaponCatagories || []).includes(x.Category)))) ?? null))(__c.Items)))(Bot.Inventory));
    let helmItem = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c || []).find((x => (((x?.Equipped) === true) && (x.Category === ItemCategory.Helm)))) ?? null))(__c.Items)))(Bot.Inventory));
    let capeItem = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c || []).find((x => (((x?.Equipped) === true) && (x.Category === ItemCategory.Cape)))) ?? null))(__c.Items)))(Bot.Inventory));
    let weapon = ((weaponItem?.Name) ?? "");
    let helm = ((helmItem?.Name) ?? "");
    let cape = ((capeItem?.Name) ?? "");
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    this.C.Logger(`[Enhancement]\nClass: ${className}\nWeapon: ${weapon}\nHelm: ${helm}\nCape: ${cape}`, "info");
    switch (String(className || "").toLowerCase()) {
      case "chaos avenger":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Anima);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Vainglory);
        break;
      case "archpaladion":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Forge);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Lament);
        break;
      case "legion revenant":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Pneuma);
        this.Adv.EnhanceItem(className, EnhancementType.Wizard);
        this.Adv.EnhanceItem(weapon, EnhancementType.Wizard, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Wizard, CapeSpecial.Vainglory);
        break;
      case "archfiend":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Forge);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Vainglory);
        break;
      case "arachnomancer":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Anima);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Vainglory);
        break;
      case "king\u0027s echo":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Pneuma);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Lament);
        break;
      case "chrono shadowslayer":
      case "chrono shadowhunter":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Vim);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Health_Vamp);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Lament);
        break;
      case "quantum chronomancer":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Anima);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Vainglory);
        break;
      case "phantom chronomancer":
        this.Adv.EnhanceItem(helm, EnhancementType.Wizard, HelmSpecial.Pneuma);
        this.Adv.EnhanceItem(className, EnhancementType.Wizard);
        this.Adv.EnhanceItem(weapon, EnhancementType.Wizard, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Wizard, CapeSpecial.Vainglory);
        break;
      case "infinity knight":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Pneuma);
        this.Adv.EnhanceItem(className, EnhancementType.Wizard);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Wizard, CapeSpecial.Vainglory);
        break;
      case "lich":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Examen);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Ravenous);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Penitence);
        break;
      case "verus doomknight":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Anima);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Vainglory);
        break;
      case "hollowborn vindicator":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Forge);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Penitence);
        break;
      case "great thief":
        this.Adv.EnhanceItem(helm, EnhancementType.Lucky, HelmSpecial.Forge);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Dauntless);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Vainglory);
        break;
      case "dragon of time":
        this.Adv.EnhanceItem(helm, EnhancementType.Wizard, HelmSpecial.Pneuma);
        this.Adv.EnhanceItem(className, EnhancementType.Wizard);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, WeaponSpecial.Elysium);
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Vainglory);
        break;
      case "arcana invoker":
        this.Adv.EnhanceItem(helm, EnhancementType.Wizard, HelmSpecial.Examen);
        this.Adv.EnhanceItem(className, EnhancementType.Lucky);
        this.Adv.EnhanceItem(weapon, EnhancementType.Lucky, (this.Adv.uRavenous() ? WeaponSpecial.Ravenous : WeaponSpecial.Valiance));
        this.Adv.EnhanceItem(cape, EnhancementType.Lucky, CapeSpecial.Vainglory);
        break;
    }
  }
  ArmyHandler(map, QuestIDs, WaitForArmysyncPath, AggroCell, checkType, Itemname = null, quant = 0, isTemp = false, UseBool = false, condition = null, PlayerCount = 0, QuestReward = null) {
    let syncPath = this.ResolveSyncPath(WaitForArmysyncPath);
    this.ClearSyncFile(WaitForArmysyncPath);
    this.C.Logger(`Players in Curreny Army: ${PlayerCount}`);
    if ((QuestReward != null)) {
      this.C.AddDrop(QuestReward);
    }
    Core.Join(map);
    this.C.Jump(AggroCell, "Left");
    if ((PlayerCount > 1)) {
      this.WaitForArmy((PlayerCount - 1), WaitForArmysyncPath);
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    if ((UseBool && (condition != null))) {
      while (!Bot.ShouldStop()) {
        if (this.CheckArmyProgressBool(condition, syncPath)) {
          (Bot.Options.AggroMonsters = false);
          this.C.Jump("Enter", "Spawn");
          this.C.Logger("All players finished farm.");
          break;
        }
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          continue;
        }
        Bot.Combat.Attack("*");
        Bot.Sleep(500);
      }
      return;
    }
    if ((Itemname != null)) {
      while (!Bot.ShouldStop()) {
        if (this.CheckArmyProgress(Itemname, quant, false, syncPath)) {
          (Bot.Options.AggroMonsters = false);
          this.C.Jump("Enter", "Spawn");
          this.C.Logger("All players finished farm.");
          break;
        }
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          continue;
        }
        Bot.Combat.Attack("*");
        Bot.Sleep(500);
      }
      return;
    }
  }
  PersistentJoinHouse() {
    const __self = this;
    if ((Bot.Player.InCombat() || Bot.Player.HasTarget)) {
      this.C.JumpWait();
    }
    if (!(Bot.House.Items || []).some((h => h.Equipped))) {
      this.C.Logger("[CoreUltra] No house available, falling back to Yulgar.");
      this.C.Join("yulgar-100000");
      return;
    }
    while (!Bot.ShouldStop()) {
      try {
        this.C.Join("whitemap-100000");
        this.C.JumpWait();
        let toSend = null;
        function modifyPacket(packet) {
          try {
            let type = packet["params"].type;
            let data = packet["params"].dataObj;
            if (((type === "json") && (!(data.houseData == null)))) {
              (toSend = String(packet));
            }
          } catch (_err) {
          }
        }
        (Bot.Events.ExtensionPacketReceived += modifyPacket);
        Bot.Send.Packet(`%xt%zm%house%1%${Bot.Player.Username()}%`);
        if (Bot.Wait.ForTrue((() => (toSend != null)), 20)) {
          Bot.Send.ClientPacket(toSend, "json");
        }
        Bot.Wait.ForMapLoad("house");
        (Bot.Events.ExtensionPacketReceived -= modifyPacket);
        for (let i = 0; (i < 7); i++) {
          Bot.Send.ClientServer(" ", "");
        }
        if ((String(Bot.Map.Name() || "").toLowerCase() === String("house" || "").toLowerCase())) {
          return;
        }
      } catch (ex) {
        this.C.Logger(`[CoreUltra] PersistentJoinHouse failed: ${ex.Message}`);
      }
      Bot.Sleep(1000);
    }
  }
};
CoreUltrav3.CheckType = CheckType;
CoreUltrav3.prototype.CheckType = CheckType;
CoreUltrav3.GetSyncMutex = (...__a) => __singleton("CoreUltrav3").GetSyncMutex(...__a);

