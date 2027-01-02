// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ChallengeBosses/Kolrv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Kolrv3 = globalThis.Kolrv3 = class Kolrv3 {
  constructor() {
    this._fbsMuteFile = "";
    this.usePotions = false;
    this.DontPreconfigure = true;
    this.OptionsStorage = "Kolrv3";
    this.MultiOptions = ["SelectDrops"];
    this.SelectDrops = [({}), ({})];
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
  get DoDailyOnly() { return Bot.Config.Get("DoDailyOnly"); }
  set DoDailyOnly(_v) {}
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
      let dailyOnly = this.DoDailyOnly;
      if (dailyOnly) {
        this.Prep();
        this.Fight();
      } else {
        if (Bot.Config.Get("SelectDrops", "GreatFlameOfYew")) {
          this.C.AddDrop("Great Flame of Yew");
        }
        while ((!Bot.ShouldStop() && !this.HasSelectedDrops())) {
          let current = Bot.Inventory.GetQuantity("Great Flame of Yew");
          let target = Bot.Config.Get("SelectDrops", "GreatFlameOfYewQuant");
          this.C.Logger(`Great Flame of Yew: ${current}/${target}`);
          this.Prep();
          this.Fight();
          this.Engine.EnableSkills();
          Bot.Sleep(1000);
        }
        if (!Bot.ShouldStop()) {
          this.C.Logger("All selected drops collected. Farm complete.");
        }
      }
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
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "kolrv3_class-v3.sync");
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    (this.usePotions = Bot.Config.Get("UsePotions"));
    if (Bot.Config.Get("DoEnh")) {
      this.Enh.ApplyKolr();
    }
    if (!this.DoDailyOnly) {
      if (Bot.Config.Get("SelectDrops", "GreatFlameOfYew")) {
        this.C.AddDrop("Great Flame of Yew");
      }
    }
    Bot.Sleep(2500);
  }
  HasSelectedDrops() {
    if (Bot.Config.Get("SelectDrops", "GreatFlameOfYew")) {
      let quant = Bot.Config.Get("SelectDrops", "GreatFlameOfYewQuant");
      if (!this.C.CheckInventory("Great Flame of Yew", quant)) {
        return false;
      }
    }
    return true;
  }
  Fight() {
    let map = "flameusurper";
    let boss = "Kolr, Usurper of Flames";
    let bossDefeatedTemp = "Choronzonite";
    let waitSyncFile = "kolrv3.sync";
    let completionSyncFile = "Kolrv3Completion.sync";
    let killSyncFile = "Kolrv3Kill.sync";
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    let questId = 10715;
    let dailyOnly = this.DoDailyOnly;
    if (dailyOnly) {
      if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
        UltraGeneral.EnsureAcceptOnce(Bot, questId);
      }
    } else {
      this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(killSyncFile));
    }
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, false, "Kolr");
    }
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    if (this.usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, false, "Kolr", false);
    }
    this.C.Join(map);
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
    let bossWasEngaged = false;
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (dailyOnly) {
        if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains(bossDefeatedTemp, 1)), completionSyncFile)) {
          this.C.Logger("Boss defeated. Finishing quest.");
          this.Engine.DisableSkills();
          this.Engine.Join(map);
          this.Ultra.PersistentJoinHouse();
          UltraGeneral.CompleteQuest(Bot, questId);
          Bot.Sleep(3000);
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
            this.Engine.DisableSkills();
            this.Engine.Join(map);
            this.Ultra.PersistentJoinHouse();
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
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Kolrv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
