// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ChallengeBosses/DeveloperTools/AstralEmpyreanv3ArmyDeathv3DevTools.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraDeath.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AstralEmpyreanv3ArmyDeathv3DevTools = globalThis.AstralEmpyreanv3ArmyDeathv3DevTools = class AstralEmpyreanv3ArmyDeathv3DevTools {
  constructor() {
    this._fbsMuteFile = "";
    this.usePotions = false;
    this.fightStartTime = DateTime.MinValue;
    this._role = "";
    this._deathRetries = 0;
    this.MaxDeathRetries = 10;
    this.DontPreconfigure = true;
    this.OptionsStorage = "AstralEmpyreanv3Army";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.C = Core;
  }
  get _tauntCts() { return __singleton("CancellationTokenSource"); }
  set _tauntCts(_v) {}
  get Engine() { return __singleton("CoreEnginev3"); }
  set Engine(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Scrolls() { return __singleton("GetScrolls"); }
  set Scrolls(_v) {}
  get Death() { return __singleton("UltraDeath"); }
  set Death(_v) {}
  ScriptMain(bot) {
    this.RunBoss();
    Bot.StopSync();
  }
  RunBoss() {
    this.C.SetOptions(true);
    (this._fbsMuteFile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua", "fbs_mute.sync"));
    try {
      File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
    } catch (_err) {
    }
    if (!Bot.Quests.IsUnlocked(9803)) {
      this.C.Logger("Quest not unlocked: Asterism\u0027s Toll, we\u0027ll continue anyway");
      Bot.Quests.UpdateQuest(9803);
    }
    try {
      while ((this._deathRetries < this.MaxDeathRetries)) {
        this.Engine.Boot();
        ((__c => __c == null ? null : __c.Cancel())(this._tauntCts));
        (this._tauntCts = []);
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        (Bot.Events.ScriptStopping += this.StopTauntEvent);
        this.Prep();
        this.Fight();
      }
    } finally {
      (Bot.Events.ScriptStopping -= this.StopTauntEvent);
      this._tauntCts.Cancel();
      try {
        if (File.Exists(this._fbsMuteFile)) {
          File.Delete(this._fbsMuteFile);
        }
      } catch (_err) {
      }
      this.Engine.DisableSkills();
      this.C.SetOptions(false);
    }
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "astralempyreanv3_class-v3.sync");
  }
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  IsTaunter() {
    let className = (Bot.Player.CurrentClass?.Name);
    return (((className === Bot.Config.Get("Taunter1Class")) || (className === Bot.Config.Get("Taunter2Class"))) || (className === Bot.Config.Get("Taunter3Class")));
  }
  MyTaunterIndex() {
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === Bot.Config.Get("Taunter1Class"))) {
      return 0;
    }
    if ((className === Bot.Config.Get("Taunter2Class"))) {
      return 1;
    }
    if ((className === Bot.Config.Get("Taunter3Class"))) {
      return 2;
    }
    return -1;
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    (this.usePotions = Bot.Config.Get("UsePotions"));
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === Bot.Config.Get("Taunter1Class"))) {
      (this._role = "Taunter1");
    } else {
      if ((className === Bot.Config.Get("Taunter2Class"))) {
        (this._role = "Taunter2");
      } else {
        if ((className === Bot.Config.Get("Taunter3Class"))) {
          (this._role = "Taunter3");
        }
      }
    }
    this.C.Logger(`[AstralEmpyreanv3] Role: ${this._role} (${className})`);
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, this.IsTaunter(), "AstralEmpyrean");
      this.Pots.UseRecommendedPotions(potionQuant, this.IsTaunter(), false, "AstralEmpyrean");
    }
    Bot.Quests.UpdateQuest(9802);
    Bot.Sleep(2500);
  }
  DoEnhs() {
    return this.Enh.ApplyAstralEmpyrean();
  }
  Fight() {
    let map = "astralshrine";
    let boss = "Astral Empyrean";
    let bossDefeatedTemp = "Astral\u0027s Supernova";
    let waitSyncFile = "AstralEmpyreanv3.sync";
    let completionSyncFile = "AstralEmpyreanv3Completion.sync";
    let retreatSyncFile = "AstralEmpyreanv3Retreat.sync";
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    let questId = 9803;
    this.C.AddDrop("Star of the Empyrean");
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, skipThird, "AstralEmpyrean");
    }
    this.Scrolls.GetScrollOfEnrage();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    if (this.usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, skipThird, false, "AstralEmpyrean");
    }
    if (skipThird) {
      this.C.Logger("[AstralEmpyreanv3] Taunter detected, equipping Scroll of Enrage.");
      this.Engine.EquipEnrage();
    }
    this.Engine.Join(map);
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    let fightTimeSyncPath = this.Ultra.ResolveSyncPath("AstralEmpyreanFightTime.sync");
    if ((this._role === "Taunter1")) {
      this.C.Logger("[AstralEmpyreanv3] Taunter1 (Primary) \u2014 setting fight start time.");
      (this.fightStartTime = UltraAsync.SetFightTime(this.C, fightTimeSyncPath));
      UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 0, 3, this._tauntCts.Token);
    } else {
      if ((this._role === "Taunter2")) {
        this.C.Logger("[AstralEmpyreanv3] Taunter2 \u2014 reading fight start time.");
        (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 1, 3, this._tauntCts.Token);
      } else {
        if ((this._role === "Taunter3")) {
          this.C.Logger("[AstralEmpyreanv3] Taunter3 \u2014 reading fight start time.");
          (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
          UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 2, 3, this._tauntCts.Token);
        }
      }
    }
    (Bot.Events.ExtensionPacketReceived += this.AstralZoneListener);
    Bot.Sleep(2000);
    let _username = Bot.Player.Username();
    let _className = (Bot.Player.CurrentClass?.Name);
    if ((!(!(_username) || String(_username).trim().length === 0) && !(!(_className) || String(_className).trim().length === 0))) {
      let _myKey = String(`${_username}|${_className}` || "").replaceAll(":", "-");
      this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(completionSyncFile), _myKey, "0");
    }
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      if ((Bot.Player.Alive() && this.Death.IsArmyWiped(armySize))) {
        this._deathRetries++;
        this.C.Logger(`[AstralEmpyreanv3] Army wipe detected. Retreating. Retry ${this._deathRetries}/${this.MaxDeathRetries}.`);
        (Bot.Events.ExtensionPacketReceived -= this.AstralZoneListener);
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        if ((this._deathRetries >= this.MaxDeathRetries)) {
          this.C.Logger(`${this.MaxDeathRetries} Retries, Stopping the scripts.`, true, true);
          break;
        }
        this.Death.ClearDeaths();
        UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), retreatSyncFile, false);
        this.C.Logger("[AstralEmpyreanv3] All retreated. Restarting fight.");
        return;
      }
      if (!Bot.Player.Alive()) {
        this._deathRetries++;
        this.C.Logger(`[AstralEmpyreanv3] Death detected. Waiting for army wipe. Retry ${this._deathRetries}/${this.MaxDeathRetries}.`);
        (Bot.Events.ExtensionPacketReceived -= this.AstralZoneListener);
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Death.SignalDeath();
        this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
        this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(retreatSyncFile));
        let wipeWaitStart = DateTime.UtcNow;
        let wipeTimeoutSec = 30;
        while (!Bot.ShouldStop()) {
          try {
            File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
          } catch (_err) {
          }
          if (this.Death.IsArmyWiped(armySize)) {
            this.C.Logger(`[AstralEmpyreanv3] Army wipe confirmed after ${((DateTime.UtcNow - wipeWaitStart)).TotalSeconds}s.`);
            break;
          }
          if ((((DateTime.UtcNow - wipeWaitStart)).TotalSeconds >= wipeTimeoutSec)) {
            this.C.Logger(`[AstralEmpyreanv3] Wipe wait timeout (${wipeTimeoutSec}s) — retreating anyway.`, "Warning");
            break;
          }
          Bot.Sleep(500);
        }
        if (Bot.ShouldStop()) {
          break;
        }
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        if ((this._deathRetries >= this.MaxDeathRetries)) {
          this.C.Logger(`${this.MaxDeathRetries} Retries, Stopping the scripts.`, true, true);
          break;
        }
        this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath("ultra_death.sync"));
        this.Death.ClearDeaths();
        UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), retreatSyncFile, false);
        this.C.Logger("[AstralEmpyreanv3] All retreated. Restarting fight.");
        return;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), completionSyncFile)) {
        this.C.Logger("Boss defeated. Finishing quest.");
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        (Bot.Events.ExtensionPacketReceived -= this.AstralZoneListener);
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      if (((Bot.Player.Target?.Name) !== boss)) {
        Bot.Combat.Attack(boss);
      }
      if (this.usePotions) {
        this.Pots.ActivateEquippedPotion();
      }
      Bot.Sleep(500);
    }
  }
  AstralZoneListener(packet) {
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.type)))(__c["params"])))(packet)) !== "json")) {
      return;
    }
    if (!Bot.Player.Alive()) {
      return;
    }
    let data = packet["params"].dataObj;
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "event")) {
      return;
    }
    let zoneSet = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.zoneSet)))(__c.args)))(data));
    if ((!(zoneSet) || String(zoneSet).trim().length === 0)) {
      return;
    }
    let x = 0;
    let y = 0;
    switch (String(zoneSet || "").toUpperCase()) {
      case "B":
        (x = 240);
        (y = 200);
        break;
      case "A":
        (x = 600);
        (y = 429);
        break;
      default:
        return;
    }
    void (Task.Run((() => Bot.Player.WalkTo(x, y))));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AstralEmpyreanv3ArmyDeathv3DevTools();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
