// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/IndividualUltras/4UltraAvatarTyndariusv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraDeath.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraAvatarTyndariusv3 = globalThis.UltraAvatarTyndariusv3 = class UltraAvatarTyndariusv3 {
  constructor() {
    this.Ball1TaunterAttackBall2 = "Verus DoomKnight";
    this.Ball2TaunterAttackBall2 = "Lord of Order";
    this.Ball2Attacker1 = "StoneCrusher";
    this.Ball2Attacker2 = "King\u0027s Echo";
    this.UltraClassesByRole = [[this.Ball1TaunterAttackBall2], [this.Ball2TaunterAttackBall2], [this.Ball2Attacker1], [this.Ball2Attacker2]];
    this.MaxDeathRetries = 10;
    this.fightStartTime = DateTime.MinValue;
    this._role = "";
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
    try {
      while ((this._deathRetries.Value < this.MaxDeathRetries)) {
        this.Engine.Boot();
        ((__c => __c == null ? null : __c.Cancel())(this._tauntCts));
        (this._tauntCts = []);
        (this._wipeCts = []);
        this._retreatComplete.Reset();
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        (Bot.Events.ScriptStopping += this.StopTauntEvent);
        UltraDeath.StartWipeMonitor(this.C, 4, this._wipeCts, this._retreatComplete, (() => UltraDeath.PerformRetreat(this.C, 4, this.MaxDeathRetries, this._deathRetries, "UltraAvatarTyndariusRetreat.sync")));
        this.Prep();
        this.Fight();
      }
    } finally {
      (Bot.Events.ScriptStopping -= this.StopTauntEvent);
      this._tauntCts.Cancel();
      this._wipeCts.Cancel();
      this.Engine.DisableSkills();
      this.C.SetOptions(false);
    }
  }
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  EquipPresetClasses() {
    let armySize = 4;
    let allowDuplicates = (armySize > this.UltraClassesByRole.length);
    this.C.Logger(`[UltraAvatarTyndarius-v3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "ultra_tyndarius_class-v3.sync", allowDuplicates);
  }
  IsTaunter() {
    return ((this._role === "Ball1TaunterAttackBall2") || (this._role === "Ball2TaunterAttackBall2"));
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === this.Ball1TaunterAttackBall2)) {
      (this._role = "Ball1TaunterAttackBall2");
    } else {
      if ((className === this.Ball2TaunterAttackBall2)) {
        (this._role = "Ball2TaunterAttackBall2");
      } else {
        if ((className === this.Ball2Attacker1)) {
          (this._role = "Ball2Attacker1");
        } else {
          (this._role = "Ball2Attacker2");
        }
      }
    }
    this.Enh.ApplyTyndarius();
    this.C.Logger(`[UltraAvatarTyndarius-v3] Role: ${this._role} (${className})`);
  }
  Fight() {
    let map = "ultratyndarius";
    let boss = "Ultra Avatar Tyndarius";
    let bossDefeatedTemp = "Ultra Avatar Tyndarius Defeated";
    let waitSyncFile = "ultra_tyndarius.sync";
    let fightTimeSyncFile = "UltraAvatarTyndariusFightTime.sync";
    let completionSyncFile = "UltraAvatarTyndariusCompletion.sync";
    let armySize = 4;
    let questId = 8245;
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
      this.C.Logger("[UltraAvatarTyndarius-v3] Taunter detected, equipping Scroll of Enrage.");
      this.Engine.EquipEnrage();
    }
    this.Engine.Join(map);
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(2000);
    let _username = Bot.Player.Username();
    let _className = (Bot.Player.CurrentClass?.Name);
    if ((!(!(_username) || String(_username).trim().length === 0) && !(!(_className) || String(_className).trim().length === 0))) {
      let _myKey = String(`${_username}|${_className}` || "").replaceAll(":", "-");
      this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(completionSyncFile), _myKey, "0");
    }
    let fightTimeSyncPath = this.Ultra.ResolveSyncPath(fightTimeSyncFile);
    if ((this._role === "Ball1TaunterAttackBall2")) {
      this.C.Logger("[UltraAvatarTyndarius-v3] Ball1TaunterAttackBall2 (Primary) \u2014 setting fight start time.");
      (this.fightStartTime = UltraAsync.SetFightTime(this.C, fightTimeSyncPath));
      UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 0, 2, this._tauntCts.Token);
    } else {
      if ((this._role === "Ball2TaunterAttackBall2")) {
        this.C.Logger("[UltraAvatarTyndarius-v3] Ball2TaunterAttackBall2 \u2014 reading fight start time.");
        (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 1, 2, this._tauntCts.Token);
      }
    }
    while ((!Bot.ShouldStop() && !this._wipeCts.IsCancellationRequested)) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), completionSyncFile)) {
        this.C.Logger("Ultra Avatar Tyndarius defeated. Finishing quest.");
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
      if ((Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && (x.MapID === 3)) && (x.HP > 0))))) {
        if (((Bot.Player.Target?.MapID) !== 3)) {
          Bot.Combat.Attack(3);
        }
      } else {
        if ((Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && (x.MapID === 1)) && (x.HP > 0))))) {
          if (((Bot.Player.Target?.MapID) !== 1)) {
            Bot.Combat.Attack(1);
          }
        } else {
          if (((Bot.Player.Target?.MapID) !== 2)) {
            Bot.Combat.Attack(2);
          }
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
    if (this._wipeCts.IsCancellationRequested) {
      this._retreatComplete.WaitOne(TimeSpan.FromSeconds(120));
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraAvatarTyndariusv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
