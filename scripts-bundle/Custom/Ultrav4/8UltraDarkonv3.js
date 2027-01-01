// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/8UltraDarkonv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraDeath.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraDarkonv3 = globalThis.UltraDarkonv3 = class UltraDarkonv3 {
  constructor() {
    this._fbsMuteFile = "";
    this.Taunter1 = "Verus DoomKnight";
    this.Taunter2 = "Lord of Order";
    this.Dps1 = "StoneCrusher";
    this.Dps2 = "King\u0027s Echo";
    this.UltraClassesByRole = [[this.Taunter1], [this.Taunter2], [this.Dps1], [this.Dps2]];
    this.MaxDeathRetries = 10;
    this.fightStartTime = DateTime.MinValue;
    this.Bot = Bot;
    this.C = Core;
  }
  get _tauntCts() { return __singleton("CancellationTokenSource"); }
  set _tauntCts(_v) {}
  get _wipeCts() { return __singleton("CancellationTokenSource"); }
  set _wipeCts(_v) {}
  get _retreatComplete() { return __singleton("ManualResetEvent"); }
  set _retreatComplete(_v) {}
  get _deathRetries() { return __singleton("RetryCounter"); }
  set _deathRetries(_v) {}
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
    try {
      while ((this._deathRetries.Value < this.MaxDeathRetries)) {
        this.Engine.Boot();
        ((__c => __c == null ? null : __c.Cancel())(this._tauntCts));
        (this._tauntCts = []);
        (this._wipeCts = []);
        this._retreatComplete.Reset();
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        (Bot.Events.ScriptStopping += this.StopTauntEvent);
        UltraDeath.StartWipeMonitor(this.C, 4, this._wipeCts, this._retreatComplete, (() => UltraDeath.PerformRetreat(this.C, 4, this.MaxDeathRetries, this._deathRetries, "UltraDarkonRetreat.sync")));
        this.Prep();
        this.Fight();
      }
    } finally {
      (Bot.Events.ScriptStopping -= this.StopTauntEvent);
      this._tauntCts.Cancel();
      this._wipeCts.Cancel();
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
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  IsTaunter() {
    let className = (Bot.Player.CurrentClass?.Name);
    return ((className === this.Taunter1) || (className === this.Taunter2));
  }
  EquipPresetClasses() {
    let armySize = 4;
    let allowDuplicates = (armySize > this.UltraClassesByRole.length);
    this.C.Logger(`[UltraDarkon-v3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "ultra_darkon_class-v3.sync", allowDuplicates);
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    this.Enh.ApplyDarkon();
    let className = (Bot.Player.CurrentClass?.Name);
    this.C.Logger(`[UltraDarkon-v3] Role: ${className}`);
  }
  Fight() {
    let map = "ultradarkon";
    let boss = "Darkon the Conductor";
    let bossDefeatedTemp = "Darkon the Conductor Defeated";
    let waitSyncFile = "Ultra_Darkon.sync";
    let fightTimeSyncFile = "UltraDarkonFightTime.sync";
    let completionSyncFile = "UltraDarkonCompletion.sync";
    let armySize = 4;
    let questId = 8746;
    if (!this.C.isCompletedBefore(8733)) {
      Bot.Quests.UpdateQuest(8733);
    }
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(fightTimeSyncFile));
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    this.Pots.EnsureRecommendedPotions(skipThird);
    this.Scrolls.GetScrollOfEnrage();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    this.Pots.UseRecommendedPotions(skipThird, false);
    if (skipThird) {
      this.C.Logger("[UltraDarkon-v3] Taunter detected, equipping Scroll of Enrage.");
      this.Engine.EquipEnrage();
    }
    this.Engine.Join(map);
    let _username = Bot.Player.Username();
    let _className = (Bot.Player.CurrentClass?.Name);
    if ((!(!(_username) || String(_username).trim().length === 0) && !(!(_className) || String(_className).trim().length === 0))) {
      let _myKey = String(`${_username}|${_className}` || "").replaceAll(":", "-");
      this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(completionSyncFile), _myKey, "0");
    }
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(2000);
    let fightTimeSyncPath = this.Ultra.ResolveSyncPath(fightTimeSyncFile);
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === this.Taunter1)) {
      this.C.Logger("[UltraDarkon-v3] Taunter1 (Primary) \u2014 setting fight start time.");
      (this.fightStartTime = UltraAsync.SetFightTime(this.C, fightTimeSyncPath));
      UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 0, this._tauntCts.Token);
    } else {
      if ((className === this.Taunter2)) {
        this.C.Logger("[UltraDarkon-v3] Taunter2 (Secondary) \u2014 reading fight start time.");
        (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 1, this._tauntCts.Token);
      }
    }
    while ((!Bot.ShouldStop() && !this._wipeCts.IsCancellationRequested)) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), completionSyncFile, armySize)) {
        this.C.Logger("Darkon the Conductor defeated. Finishing quest.");
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        (this._deathRetries.Value = this.MaxDeathRetries);
        break;
      }
      Bot.Combat.Attack(boss);
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
    if (this._wipeCts.IsCancellationRequested) {
      this._retreatComplete.WaitOne(TimeSpan.FromSeconds(120));
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDarkonv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
