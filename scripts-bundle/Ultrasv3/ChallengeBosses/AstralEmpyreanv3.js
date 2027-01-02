// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ChallengeBosses/AstralEmpyreanv3.cs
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

var AstralEmpyreanv3 = globalThis.AstralEmpyreanv3 = class AstralEmpyreanv3 {
  constructor() {
    this._fbsMuteFile = "";
    this.usePotions = false;
    this.fightStartTime = DateTime.MinValue;
    this._role = "";
    this._deathRetries = 0;
    this.MaxDeathRetries = 10;
    this.DontPreconfigure = true;
    this.OptionsStorage = "AstralEmpyreanv3";
    this.MultiOptions = ["SelectDrops"];
    this.SelectDrops = [({})];
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
  get DoDailyOnly() { return Bot.Config.Get("DoDailyOnly"); }
  set DoDailyOnly(_v) {}
  ScriptMain(bot) {
    this.RunBoss();
    Bot.StopSync();
  }
  HasSelectedDrops() {
    if (Bot.Config.Get("SelectDrops", "NovaEmpyreanGuard")) {
      if (!this.C.CheckInventory("Nova Empyrean Guard", 1)) {
        return false;
      }
    }
    return true;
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
      let dailyOnly = this.DoDailyOnly;
      if (dailyOnly) {
        while ((this._deathRetries < this.MaxDeathRetries)) {
          this.Engine.Boot();
          ((__c => __c == null ? null : __c.Cancel())(this._tauntCts));
          (this._tauntCts = []);
          (Bot.Events.ScriptStopping -= this.StopTauntEvent);
          (Bot.Events.ScriptStopping += this.StopTauntEvent);
          this.Prep();
          this.Fight();
        }
      } else {
        if (Bot.Config.Get("SelectDrops", "NovaEmpyreanGuard")) {
          this.C.AddDrop("Nova Empyrean Guard");
        }
        while ((!Bot.ShouldStop() && !this.HasSelectedDrops())) {
          let current = Bot.Inventory.GetQuantity("Nova Empyrean Guard");
          this.C.Logger(`Nova Empyrean Guard: ${current}/1`);
          this.Engine.Boot();
          ((__c => __c == null ? null : __c.Cancel())(this._tauntCts));
          (this._tauntCts = []);
          (Bot.Events.ScriptStopping -= this.StopTauntEvent);
          (Bot.Events.ScriptStopping += this.StopTauntEvent);
          this.Prep();
          this.Fight();
          this.Engine.EnableSkills();
          Bot.Sleep(1000);
        }
        if (!Bot.ShouldStop()) {
          this.C.Logger("Nova Empyrean Guard collected. Farm complete.");
        }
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
    if (!this.DoDailyOnly) {
      if (Bot.Config.Get("SelectDrops", "NovaEmpyreanGuard")) {
        this.C.AddDrop("Nova Empyrean Guard");
      }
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
    let killSyncFile = "AstralEmpyreanKill.sync";
    let wipeSyncFile = "AstralEmpyreanWipe.sync";
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    let questId = 9803;
    let dailyOnly = this.DoDailyOnly;
    if (dailyOnly) {
      if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
        UltraGeneral.EnsureAcceptOnce(Bot, questId);
      }
    } else {
      this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(killSyncFile));
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(wipeSyncFile));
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
    let bossWasEngaged = false;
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
      if (dailyOnly) {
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
          (this._deathRetries = this.MaxDeathRetries);
          break;
        }
      } else {
        if ((Bot.Player.HasTarget && ((Bot.Player.Target?.Name) === boss))) {
          (bossWasEngaged = true);
        }
        if ((bossWasEngaged && ((!Bot.Player.HasTarget || ((Bot.Player.Target?.HP) <= 0))))) {
          let key = `${Bot.Player.Username()}|kill`;
          this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(killSyncFile), key, "1");
          let lines = this.Ultra.ReadLines(this.Ultra.ResolveSyncPath(killSyncFile));
          let killCount = (lines || []).filter((l => (l || []).includes(":1:"))).length;
          this.C.Logger(`Boss kill signal: ${killCount}/${armySize}`);
          if ((killCount >= armySize)) {
            this.C.Logger("All players confirmed boss kill. Retreating to house.");
            (this._deathRetries = 0);
            (Bot.Events.ScriptStopping -= this.StopTauntEvent);
            this._tauntCts.Cancel();
            this.Engine.DisableSkills();
            this.Engine.Join(map);
            this.Ultra.PersistentJoinHouse();
            (Bot.Events.ExtensionPacketReceived -= this.AstralZoneListener);
            Bot.Sleep(3000);
            break;
          }
        }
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
  const __inst = new AstralEmpyreanv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
