// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesDailies/KathoolNoOptionv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var KathoolNoOpv3 = globalThis.KathoolNoOpv3 = class KathoolNoOpv3 {
  constructor() {
    this._fbsMuteFile = "";
    this.Dps1 = "Verus DoomKnight";
    this.Dps2 = "King\u0027s Echo";
    this.Dps3 = "Lord of Order";
    this.Dps4 = "StoneCrusher";
    this.UltraClassesByRole = [[this.Dps1], [this.Dps2], [this.Dps3], [this.Dps4]];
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
    (Bot.Flash.FlashCall += this.KathoolFlashListener);
    try {
      this.Prep();
      this.Fight();
    } finally {
      (Bot.Flash.FlashCall -= this.KathoolFlashListener);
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
    this.C.Logger(`[Kathoolv3] Equipping DPS classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "kathoolv3_class.sync", allowDuplicates);
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    this.Enh.Apply();
    this.Scrolls.BuyVigil();
    Bot.Sleep(2500);
  }
  UseVigilAsync() {
    for (let i = 0; (i < 60); i++) {
      this.Engine.Cast(5);
      Task.Delay(50);
    }
  }
  KathoolFlashListener(name, args) {
    try {
      if ((name !== "packetFromServer")) {
        return;
      }
      let data = null;
      let packet = JsonConvert.DeserializeObject(args[0]);
      (data = ((__c => __c == null ? null : (__c["b"]?.["o"]))(packet)));
      if (((data == null) || (((__c => __c == null ? null : String(__c))(data["cmd"])) !== "ct"))) {
        return;
      }
      if ((data["anims"] != null)) {
        for (const anim of __iter(data["anims"])) {
          if (((anim?.msg) != null)) {
            let msg = anim.msg;
            if ((msg || []).includes("You cannot resist.")) {
              this.C.Logger("[Kathool] Detected \u0027You cannot resist.\u0027 \u2014 using Vigil.");
              void (this.UseVigilAsync());
            }
          }
        }
      }
    } catch (_err) {
    }
  }
  Fight() {
    let map = "kathooldepths";
    let boss = "God of the Depths";
    let bossDefeatedTemp = "Sacrosanct Morsel";
    let waitSyncFile = "kathoolv3.sync";
    let completionSyncFile = "Kathoolv3Completion.sync";
    let armySize = 4;
    let questId = 9350;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let potionQuant = 10;
    this.Pots.EnsureRecommendedPotions(potionQuant, true);
    this.Scrolls.BuyVigil();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    this.Pots.UseRecommendedPotions(potionQuant, true, false);
    this.Scrolls.EquipVigil();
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
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      let priority = [3, 1, 2];
      let targetMapId = 0;
      for (const mapId of __iter(priority)) {
        let mon = ((Bot.Monsters.MapMonsters || []).find((m => (((m != null) && (m.MapID === mapId)) && m.Alive))) ?? null);
        if ((mon != null)) {
          (targetMapId = mapId);
          break;
        }
      }
      if (((targetMapId > 0) && ((((Bot.Player.Target?.MapID) !== targetMapId) || !Bot.Player.HasTarget)))) {
        Bot.Combat.Attack(targetMapId);
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KathoolNoOpv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
