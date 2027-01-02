// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ChallengeBosses/Kasukov3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Kasukov3 = globalThis.Kasukov3 = class Kasukov3 {
  constructor() {
    this._fbsMuteFile = "";
    this.WhirlpoolMapID = 1;
    this.KasukoMapID = 2;
    this.Taunter1AttackWhirlpool1 = "Taunter1AttackWhirlpool1";
    this.Taunter2AttackWhirlpool2 = "Taunter2AttackWhirlpool2";
    this.usePotions = false;
    this.fightStartTime = DateTime.MinValue;
    this._role = "";
    this.DontPreconfigure = true;
    this.OptionsStorage = "Kasukov3";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
    (this._tauntCts = []);
    (Bot.Events.ScriptStopping -= this.StopTauntEvent);
    (Bot.Events.ScriptStopping += this.StopTauntEvent);
    try {
      this.Prep();
      this.Fight();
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
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  IsTaunter() {
    let className = (Bot.Player.CurrentClass?.Name);
    return ((className === Bot.Config.Get("Taunter1Class")) || (className === Bot.Config.Get("Taunter2Class")));
  }
  MyTaunterIndex() {
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === Bot.Config.Get("Taunter1Class"))) {
      return 0;
    }
    if ((className === Bot.Config.Get("Taunter2Class"))) {
      return 1;
    }
    return -1;
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "kasukov3_class-v3.sync");
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    (this.usePotions = Bot.Config.Get("UsePotions"));
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === Bot.Config.Get("Taunter1Class"))) {
      (this._role = this.Taunter1AttackWhirlpool1);
    } else {
      if ((className === Bot.Config.Get("Taunter2Class"))) {
        (this._role = this.Taunter2AttackWhirlpool2);
      }
    }
    this.C.Logger(`[Kasukov3] Role: ${this._role} (${className})`);
    if (Bot.Config.Get("DoEnh")) {
      this.Enh.Apply();
    }
    let skipThird = this.IsTaunter();
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, skipThird);
      this.Pots.UseRecommendedPotions(potionQuant, skipThird, false);
    }
    Bot.Sleep(2500);
  }
  Fight() {
    let map = "lavarockshore";
    let boss = "Kasuko";
    let bossDefeatedTemp = "Molten Heart";
    let waitSyncFile = "kasukov3.sync";
    let completionSyncFile = "Kasukov3Completion.sync";
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    let questId = 9254;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, skipThird);
    }
    this.Scrolls.GetScrollOfEnrage();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    if (this.usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, skipThird, false);
    }
    if (skipThird) {
      this.C.Logger("[Kasukov3] Taunter detected, equipping Scroll of Enrage.");
      this.Engine.EquipEnrage();
    }
    this.Engine.Join(map);
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    let fightTimeSyncPath = this.Ultra.ResolveSyncPath("Kasukov3FightTime.sync");
    if ((this._role === this.Taunter1AttackWhirlpool1)) {
      this.C.Logger("[Kasukov3] Taunter1 (Primary) \u2014 setting fight start time.");
      (this.fightStartTime = UltraAsync.SetFightTime(this.C, fightTimeSyncPath));
      UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 0, 2, this._tauntCts.Token);
    } else {
      if ((this._role === this.Taunter2AttackWhirlpool2)) {
        this.C.Logger("[Kasukov3] Taunter2 \u2014 reading fight start time.");
        (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 1, 2, this._tauntCts.Token);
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
        this.C.Logger("Kasuko defeated. Finishing quest.");
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      if (this.IsTaunter()) {
        let elapsed = ((DateTime.UtcNow - this.fightStartTime)).TotalSeconds;
        let pulseInterval = 5;
        let cycleLength = (2 * pulseInterval);
        let timeInCycle = (elapsed % cycleLength);
        let myFireTime = (this.MyTaunterIndex() * pulseInterval);
        let startWindow = ((((myFireTime - 1) + cycleLength)) % cycleLength);
        let endWindow = (((myFireTime + 3)) % cycleLength);
        let inTauntWindow = false;
        if ((startWindow < endWindow)) {
          (inTauntWindow = ((timeInCycle >= startWindow) && (timeInCycle <= endWindow)));
        } else {
          (inTauntWindow = ((timeInCycle >= startWindow) || (timeInCycle <= endWindow)));
        }
        if (inTauntWindow) {
          if (((Bot.Player.Target?.Name) !== boss)) {
            Bot.Combat.Attack(boss);
          }
        } else {
          if ((Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && (x.MapID === this.WhirlpoolMapID)) && (x.HP > 0))))) {
            if (((Bot.Player.Target?.MapID) !== this.WhirlpoolMapID)) {
              Bot.Combat.Attack(this.WhirlpoolMapID);
            }
          } else {
            if (((Bot.Player.Target?.Name) !== boss)) {
              Bot.Combat.Attack(boss);
            }
          }
        }
      } else {
        if ((Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && (x.MapID === this.WhirlpoolMapID)) && (x.HP > 0))))) {
          if (((Bot.Player.Target?.MapID) !== this.WhirlpoolMapID)) {
            Bot.Combat.Attack(this.WhirlpoolMapID);
          }
        } else {
          if (((Bot.Player.Target?.Name) !== boss)) {
            Bot.Combat.Attack(boss);
          }
        }
      }
      if (this.usePotions) {
        this.Pots.ActivateEquippedPotion();
      }
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Kasukov3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
