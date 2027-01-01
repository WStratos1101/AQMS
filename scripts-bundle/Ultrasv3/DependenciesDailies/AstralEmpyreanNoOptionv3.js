// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesDailies/AstralEmpyreanNoOptionv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraAsync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraDeath.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AstralEmpyreanNoOpv3 = globalThis.AstralEmpyreanNoOpv3 = class AstralEmpyreanNoOpv3 {
  constructor() {
    this._fbsMuteFile = "";
    this.Taunter1 = "Verus DoomKnight";
    this.Taunter2 = "Lord of Order";
    this.Taunter3 = "ArchPaladin";
    this.Dps1 = "StoneCrusher";
    this.UltraClassesByRole = [[this.Taunter1], [this.Taunter2], [this.Taunter3], [this.Dps1]];
    this.fightStartTime = DateTime.MinValue;
    this._role = "";
    this._deathRetries = 0;
    this.MaxDeathRetries = 10;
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
    let armySize = 4;
    let allowDuplicates = (armySize > this.UltraClassesByRole.length);
    this.C.Logger(`[AstralEmpyreanv3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "astralempyreanv3_class-v3.sync", allowDuplicates);
  }
  StopTauntEvent(e) {
    this._tauntCts.Cancel();
    return true;
  }
  IsTaunter() {
    return (((this._role === "Taunter1") || (this._role === "Taunter2")) || (this._role === "Taunter3"));
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    let className = (Bot.Player.CurrentClass?.Name);
    if ((className === this.Taunter1)) {
      (this._role = "Taunter1");
    } else {
      if ((className === this.Taunter2)) {
        (this._role = "Taunter2");
      } else {
        if ((className === this.Taunter3)) {
          (this._role = "Taunter3");
        } else {
          (this._role = "Dps1");
        }
      }
    }
    this.C.Logger(`[AstralEmpyreanv3] Role: ${this._role} (${className})`);
    this.Enh.ApplyAstralEmpyrean();
    Bot.Quests.UpdateQuest(9802);
    Bot.Sleep(2500);
  }
  Fight() {
    let map = "astralshrine";
    let boss = "Astral Empyrean";
    let bossDefeatedTemp = "Astral\u0027s Supernova";
    let waitSyncFile = "AstralEmpyreanv3.sync";
    let completionSyncFile = "AstralEmpyreanv3Completion.sync";
    let wipeSyncFile = "AstralEmpyreanWipe.sync";
    let armySize = 4;
    let questId = 9803;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(wipeSyncFile));
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    this.Pots.EnsureRecommendedPotions(30, skipThird, "AstralEmpyrean");
    this.Scrolls.GetScrollOfEnrage();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    this.Pots.UseRecommendedPotions(30, skipThird, false, "AstralEmpyrean");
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
      if (UltraGeneral.IsWholeArmyDead(this.Ultra, Bot, this.Ultra.ResolveSyncPath(wipeSyncFile))) {
        this._deathRetries++;
        this.C.Logger(`[AstralEmpyreanv3] Army wipe detected (${this._deathRetries}/${this.MaxDeathRetries}). Retreating to house.`);
        (Bot.Events.ExtensionPacketReceived -= this.AstralZoneListener);
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        if ((this._deathRetries >= this.MaxDeathRetries)) {
          this.C.Logger(`${this.MaxDeathRetries} wipes reached. Stopping the bot.`, true, true);
          break;
        }
        Bot.Sleep(3000);
        return;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), completionSyncFile)) {
        this.C.Logger("Boss defeated. Finishing quest.");
        (Bot.Events.ExtensionPacketReceived -= this.AstralZoneListener);
        (Bot.Events.ScriptStopping -= this.StopTauntEvent);
        this._tauntCts.Cancel();
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        (this._deathRetries = this.MaxDeathRetries);
        break;
      }
      if (((Bot.Player.Target?.Name) !== boss)) {
        Bot.Combat.Attack(boss);
      }
      this.Pots.ActivateEquippedPotion();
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
  const __inst = new AstralEmpyreanNoOpv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
