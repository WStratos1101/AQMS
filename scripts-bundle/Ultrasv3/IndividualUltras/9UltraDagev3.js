// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/IndividualUltras/9UltraDagev3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraDagev3 = globalThis.UltraDagev3 = class UltraDagev3 {
  constructor() {
    this._fbsMuteFile = "";
    this.Taunter1 = "Verus DoomKnight";
    this.Taunter2 = "ArchPaladin";
    this.Decayer = "Lord of Order";
    this.Dps1 = "King\u0027s Echo";
    this.UltraClassesByRole = [[this.Taunter1], [this.Taunter2], [this.Decayer], [this.Dps1]];
    this.fightStartTime = DateTime.MinValue;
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
      (Bot.Events.ExtensionPacketReceived += this.UltraDageListener);
      try {
        this.Prep();
        this.Fight();
      } finally {
        (Bot.Events.ExtensionPacketReceived -= this.UltraDageListener);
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
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  IsTaunter() {
    let className = (Bot.Player.CurrentClass?.Name);
    return ((className === this.Taunter1) || (className === this.Taunter2));
  }
  IsDecayer() {
    let className = (Bot.Player.CurrentClass?.Name);
    return (className === this.Decayer);
  }
  EquipPresetClasses() {
    let armySize = 4;
    let allowDuplicates = (armySize > this.UltraClassesByRole.length);
    this.C.Logger(`[UltraDage-v3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "ultra_dage_class-v3.sync", allowDuplicates);
  }
  Prep() {
    if (!this.C.isCompletedBefore(793)) {
      Bot.Quests.UpdateQuest(793);
    }
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    this.Enh.ApplyDage();
    let className = (Bot.Player.CurrentClass?.Name);
    this.C.Logger(`[UltraDage-v3] Role: ${className}`);
  }
  Fight() {
    let map = "ultradage";
    let boss = "Dage the Dark Lord";
    let bossDefeatedTemp = "Dage the Dark Lord Defeated";
    let waitSyncFile = "ultra_dage.sync";
    let fightTimeSyncFile = "UltraDageFightTime.sync";
    let completionSyncFile = "UltraDageCompletion.sync";
    let armySize = 4;
    let questId = 8547;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(fightTimeSyncFile));
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    this.Pots.EnsureRecommendedPotions(skipThird, "Dage");
    this.Scrolls.GetScrollOfEnrage();
    this.Scrolls.GetScrollOfDecay();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    this.Pots.UseRecommendedPotions(skipThird, false, "Dage");
    if (skipThird) {
      this.C.Logger("[UltraDage-v3] Taunter detected, equipping Scroll of Enrage.");
      this.Engine.EquipEnrage();
    }
    if (this.IsDecayer()) {
      this.C.Logger("[UltraDage-v3] Decayer detected, equipping Scroll of Decay.");
      this.Engine.EquipDecay();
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
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === this.Taunter1)) {
      this.C.Logger("[UltraDage-v3] Taunter1 (Primary) \u2014 setting fight start time.");
      (this.fightStartTime = UltraAsync.SetFightTime(this.C, fightTimeSyncPath));
      UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 0, this._tauntCts.Token);
    } else {
      if ((className === this.Taunter2)) {
        this.C.Logger("[UltraDage-v3] Taunter2 (Secondary) \u2014 reading fight start time.");
        (this.fightStartTime = UltraAsync.GetFightTime(this.Ultra, this.C, fightTimeSyncPath));
        UltraAsync.StartTauntLoop(Bot, this.C, this.Engine, this.fightStartTime, 1, this._tauntCts.Token);
      }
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
        this.C.Logger("Dage the Dark Lord defeated. Finishing quest.");
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      Bot.Combat.Attack(boss);
      this.Pots.ActivateEquippedPotion();
      if (((this.IsDecayer() && this.Engine.HasAura("Legionnaire")) && this.Engine.Left("Legionnaire", 12))) {
        void (this.DecayAsync(boss));
      }
      Bot.Sleep(500);
    }
  }
  UltraDageListener(packet) {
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
    if (!(!(zoneSet) || String(zoneSet).trim().length === 0)) {
      let targetX = (zoneSet.Equals("A", StringComparison.OrdinalIgnoreCase) ? 122 : (zoneSet.Equals("B", StringComparison.OrdinalIgnoreCase) ? 856 : 0));
      if ((targetX !== 0)) {
        void (Task.Run((() => { Bot.Player.WalkTo(targetX, 420); Bot.Wait.ForTrue((() => (Math.Abs((Bot.Player.X - targetX)) < 40)), 10); Bot.Sleep(2000);  })));
        return;
      }
    }
    if ((!(zoneSet) || String(zoneSet).trim().length === 0)) {
      void (Task.Run((() => { Bot.Sleep(5000); let middleX = 500; Bot.Player.WalkTo(middleX, 420); Bot.Wait.ForTrue((() => (Math.Abs((Bot.Player.X - middleX)) < 40)), 10);  })));
      return;
    }
  }
  DecayAsync(bossName) {
    for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
      if (!Bot.Player.Alive()) {
        break;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(bossName);
      }
      this.Engine.Cast(5);
      Task.Delay(50);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDagev3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
