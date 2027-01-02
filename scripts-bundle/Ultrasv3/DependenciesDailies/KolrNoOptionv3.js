// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesDailies/KolrNoOptionv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var KolrNoOpv3 = globalThis.KolrNoOpv3 = class KolrNoOpv3 {
  constructor() {
    this._fbsMuteFile = "";
    this.Group1Dps1 = "King\u0027s Echo";
    this.Group1Dps2 = "Lord of Order";
    this.Group2Dps1 = "King\u0027s Echo";
    this.Group2Dps2 = "Lord of Order";
    this.UltraClassesByRole = [[this.Group1Dps1], [this.Group1Dps2], [this.Group2Dps1], [this.Group2Dps2]];
    this._roomOffset = 0;
    this.Bot = Bot;
    this.C = Core;
  }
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
    try {
      this.Prep();
      this.Fight();
    } finally {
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
    let allowDuplicates = true;
    this.C.Logger(`[Kolrv3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "kolrv3_class.sync", allowDuplicates);
    this.AssignGroup(armySize);
  }
  AssignGroup(armySize) {
    let username = Bot.Player.Username();
    let groupSync = this.Ultra.ResolveSyncPath("kolrv3_group.sync");
    this.Ultra.UpdateEntry(groupSync, username, "1");
    Bot.Sleep(500);
    while (!Bot.ShouldStop()) {
      let lines = this.Ultra.ReadLines(groupSync);
      let valid = Array.from(((lines || []).map((l => String(l || "").split(":")[0])) || []).filter((n => !(!(n) || String(n).trim().length === 0))).Distinct(StringComparer.OrdinalIgnoreCase) || []);
      if ((valid.length >= armySize)) {
        break;
      }
      this.Ultra.UpdateEntry(groupSync, username, "1");
      Bot.Sleep(500);
    }
    let accounts = Array.from(((this.Ultra.ReadLines(groupSync) || []).map((l => String(l || "").split(":")[0])) || []).filter((n => !(!(n) || String(n).trim().length === 0))).Distinct(StringComparer.OrdinalIgnoreCase).OrderBy((n => n), StringComparer.OrdinalIgnoreCase) || []);
    let myIndex = accounts.FindIndex((a => (String(a || "").toLowerCase() === String(username || "").toLowerCase())));
    let half = (armySize / 2);
    (this._roomOffset = (((myIndex / half)) * 10));
    this.C.Logger(`[Kolrv3] Assigned to Group${(((myIndex / half)) + 1)} (room offset: +${this._roomOffset})`);
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    this.Enh.ApplyKolr();
    Bot.Sleep(2500);
  }
  Fight() {
    let boss = "Kolr, Usurper of Flames";
    let bossDefeatedTemp = "Choronzonite";
    let waitSyncFile = "kolrv3.sync";
    let completionSyncFile = "Kolrv3Completion.sync";
    let armySize = 4;
    let questId = 10715;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let potionQuant = 10;
    this.Pots.EnsureRecommendedPotions(potionQuant, false, "Kolr");
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    this.Pots.UseRecommendedPotions(potionQuant, false, "Kolr", false);
    this.C.Join(`flameusurper-${(this.C.PrivateRoomNumber + this._roomOffset)}`);
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCellOneMonster(boss);
    Bot.Player.SetSpawnPoint();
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
        this.Engine.DisableSkills();
        this.C.Join(`flameusurper-${(this.C.PrivateRoomNumber + this._roomOffset)}`);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      if (((Bot.Player.Target?.Name) !== boss)) {
        Bot.Combat.Attack(boss);
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KolrNoOpv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
