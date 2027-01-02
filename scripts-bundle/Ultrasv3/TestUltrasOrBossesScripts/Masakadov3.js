// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/TestUltrasOrBossesScripts/Masakadov3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraCounterAttack.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Masakadov3 = globalThis.Masakadov3 = class Masakadov3 {
  constructor() {
    this._fbsMuteFile = "";
    this.usePotions = false;
    this._role = "";
    this.DontPreconfigure = true;
    this.OptionsStorage = "Masakadov3";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
    this.Engine.Boot();
    UltraCounterAttack.Enable();
    try {
      ((__c => __c == null ? null : __c.Cancel())(this._tauntCts));
      (this._tauntCts = []);
      (Bot.Events.ScriptStopping -= this.StopTauntEvent);
      (Bot.Events.ScriptStopping += this.StopTauntEvent);
      this.Prep();
      this.Fight();
    } finally {
      (Bot.Events.ScriptStopping -= this.StopTauntEvent);
      UltraCounterAttack.Disable();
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
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "masakadov3_class.sync");
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    (this.usePotions = Bot.Config.Get("UsePotions"));
    let className = (Bot.Player.CurrentClass?.Name);
    let tc1 = Bot.Config.Get("TauntClass1");
    let tc2 = Bot.Config.Get("TauntClass2");
    let hasTwoTaunters = (!(!(tc1) || String(tc1).trim().length === 0) && !(!(tc2) || String(tc2).trim().length === 0));
    if (hasTwoTaunters) {
      if ((className === tc1)) {
        (this._role = "Taunter1");
      } else {
        if ((className === tc2)) {
          (this._role = "Taunter2");
        } else {
          (this._role = "Dps");
        }
      }
    } else {
      if ((className === tc1)) {
        (this._role = "Taunter");
      } else {
        (this._role = "Dps");
      }
    }
    this.C.Logger(`[Masakadov3] Role: ${this._role} (${className})`);
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    let potionQuant = Bot.Config.Get("PotionQuantity");
    Bot.Sleep(2500);
  }
  DoEnhs() {
    return this.Enh.Apply();
  }
  IsTaunter() {
    return (((this._role === "Taunter") || (this._role === "Taunter1")) || (this._role === "Taunter2"));
  }
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  Fight() {
    let map = "victormatsuri";
    let boss = "Masakado";
    let bossDefeatedTemp = "Agehachou Crest";
    let waitSyncFile = "masakadov3_ready.sync";
    let fightTimeSyncFile = "masakadov3_fighttime.sync";
    let completionSyncFile = "masakadov3_completion.sync";
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    let questId = 10295;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(fightTimeSyncFile));
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, skipThird);
    }
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    if (this.usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, skipThird, false);
    }
    if (skipThird) {
      this.C.Logger("[Masakadov3] Taunter detected, equipping Scroll of Enrage.");
      this.Engine.EquipEnrage();
    }
    this.Engine.Join(map);
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    let fightTimeSyncPath = this.Ultra.ResolveSyncPath(fightTimeSyncFile);
    let hasTwoTaunters = !(!(Bot.Config.Get("TauntClass2")) || String(Bot.Config.Get("TauntClass2")).trim().length === 0);
    if (hasTwoTaunters) {
      if ((this._role === "Taunter1")) {
        this.C.Logger("[Masakadov3] Taunter1 (Primary) \u2014 setting fight start time.");
        let fightStart = UltraAsync.SetFightTime(this.C, fightTimeSyncPath);
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, fightStart, 0, 2, this._tauntCts.Token);
      } else {
        if ((this._role === "Taunter2")) {
          this.C.Logger("[Masakadov3] Taunter2 (Secondary) \u2014 reading fight start time.");
          let fightStart = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath);
          UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, fightStart, 1, 2, this._tauntCts.Token);
        }
      }
    } else {
      if ((this._role === "Taunter")) {
        this.C.Logger("[Masakadov3] Taunter detected \u2014 starting taunt loop.");
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, DateTime.UtcNow, 0, 1, this._tauntCts.Token);
      }
    }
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
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), completionSyncFile)) {
        this.C.Logger("Boss defeated. Finishing quest.");
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        UltraCounterAttack.Disable();
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      Bot.Combat.Attack(boss);
      if (this.usePotions) {
        this.Pots.ActivateEquippedPotion();
      }
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Masakadov3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
