// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/UltraDeath.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");

var UltraDeath = globalThis.UltraDeath = class UltraDeath {
  constructor() {
    this.DeathSyncFile = "ultra_death.sync";
    this.Bot = Bot;
    this.C = Core;
  }
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  SignalDeath() {
    let path = this.Ultra.ResolveSyncPath(this.DeathSyncFile);
    let key = `${Bot.Player.Username()}|death`;
    this.Ultra.UpdateEntry(path, key, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
  }
  HasDeathOccurred() {
    let ts = null;
    let path = this.Ultra.ResolveSyncPath(this.DeathSyncFile);
    let lines = this.Ultra.ReadLines(path);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let staleThreshold = 30;
    for (const line of __iter(lines)) {
      let parts = String(line || "").split(":");
      if ((parts.length < 2)) {
        continue;
      }
      if (!long.TryParse(parts[1], null)) {
        continue;
      }
      if (((now - ts) <= staleThreshold)) {
        return true;
      }
    }
    return false;
  }
  CountDeadPlayers(staleThresholdSec = 30) {
    let ts = null;
    let path = this.Ultra.ResolveSyncPath(this.DeathSyncFile);
    let lines = this.Ultra.ReadLines(path);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let deadPlayers = ({});
    for (const line of __iter(lines)) {
      let parts = String(line || "").split(":");
      if ((parts.length < 2)) {
        continue;
      }
      let username = ((__c => __c == null ? null : String(__c || "").trim())(parts[0]));
      if ((!(username) || String(username).trim().length === 0)) {
        continue;
      }
      let keyParts = String(username || "").split("|");
      if (((keyParts.length < 1) || (!(keyParts[0]) || String(keyParts[0]).trim().length === 0))) {
        continue;
      }
      if (!long.TryParse(parts[1], null)) {
        continue;
      }
      if (((now - ts) <= staleThresholdSec)) {
        (deadPlayers.push(keyParts[0]));
      }
    }
    return deadPlayers.length;
  }
  IsArmyWiped(requiredDead, staleThresholdSec = 15) {
    return (this.CountDeadPlayers(staleThresholdSec) >= requiredDead);
  }
  ClearDeaths() {
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(this.DeathSyncFile));
  }
  MonitorDeathAsync(token) {
    while (!token.IsCancellationRequested) {
      try {
        if (!Bot.Player.Alive()) {
          this.SignalDeath();
          this.C.Logger("[UltraDeath] Death detected, signaling army.");
        }
        Task.Delay(500, token);
      } catch (_err) {
        break;
      }
    }
  }
  WaitForDeathAsync(timeoutSecs = 60, token = null) {
    let start = DateTime.UtcNow;
    while (!token.IsCancellationRequested) {
      if (this.HasDeathOccurred()) {
        return true;
      }
      if ((((DateTime.UtcNow - start)).TotalSeconds >= timeoutSecs)) {
        return false;
      }
      try {
        Task.Delay(500, token);
      } catch (_err) {
        break;
      }
    }
    return false;
  }
  StartWipeMonitor(C, armySize, wipeCts, retreatComplete, onWipe = null) {
    let t = __singleton("Thread");
    (t.IsBackground = true);
    t.Start();
  }
  WipeMonitorLoop(C, armySize, wipeCts, retreatComplete, onWipe) {
    let death = __singleton("UltraDeath");
    let bot = IScriptInterface.Instance;
    while (!wipeCts.IsCancellationRequested) {
      try {
        if (!bot.Player.Alive) {
          death.SignalDeath();
          C.Logger("[UltraDeath] Death detected, signaling army.");
        }
        if (death.IsArmyWiped(armySize)) {
          C.Logger("[UltraDeath] Army wipe detected \u2014 running retreat.");
          wipeCts.Cancel();
          ((__c => __c == null ? null : __c.Invoke())(onWipe));
          return;
        }
        Thread.Sleep(500);
      } catch (ex) {
        C.Logger(`[UltraDeath] WipeMonitor error: ${ex.Message}`);
      } finally {
        if (wipeCts.IsCancellationRequested) {
          retreatComplete.Set();
        }
      }
    }
    retreatComplete.Set();
  }
  PerformRetreat(C, armySize, maxRetries, retryCount, retreatSyncFile) {
    let currentRetries = Interlocked.Increment(retryCount.Value);
    C.Logger(`[UltraDeath] Retreating. Retry ${currentRetries}/${maxRetries}.`);
    __singleton("CoreUltrav3").PersistentJoinHouse();
    if ((currentRetries >= maxRetries)) {
      C.Logger(`${maxRetries} Retries, Stopping the scripts.`, true, true);
      return;
    }
    __singleton("UltraDeath").ClearDeaths();
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), retreatSyncFile, false);
    C.Logger("[UltraDeath] All retreated. Restarting fight.");
  }
};
UltraDeath.StartWipeMonitor = (...__a) => __singleton("UltraDeath").StartWipeMonitor(...__a);
UltraDeath.WipeMonitorLoop = (...__a) => __singleton("UltraDeath").WipeMonitorLoop(...__a);
UltraDeath.PerformRetreat = (...__a) => __singleton("UltraDeath").PerformRetreat(...__a);

var RetryCounter = globalThis.RetryCounter = class RetryCounter {
  constructor() {
    this.Value = 0;
  }
};

