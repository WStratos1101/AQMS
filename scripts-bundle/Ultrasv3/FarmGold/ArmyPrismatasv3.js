// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/FarmGold/ArmyPrismatasv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var ArmyPristmasv3 = globalThis.ArmyPristmasv3 = class ArmyPristmasv3 {
  constructor() {
    this.OptionsStorage = "ArmyPristmas-v2";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
    this.sCore = Core;
  }
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  ScriptMain(Bot) {
    (this.C.BankingBlackList.push(...(["Elemental Binding"] || [])));
    this.C.SetOptions(true);
    this.C.Logger("Elemental Bindings will be sold every 100\nClass presets will be applied if configured.");
    Core.Boot();
    try {
      this.Prep();
      this.KillPrismatas();
    } finally {
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  Prep() {
    this.C.Logger("Preparing Army Prismatas...");
    this.EquipPresetClasses();
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
  }
  KillPrismatas() {
    let map = "archmage";
    let boss = "Prismata";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    Core.Join("whitemap");
    Bot.Wait.ForMapLoad("whitemap");
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    if ((armySize > 1)) {
      this.Ultra.WaitForArmy((armySize - 1), "ArmyPrismatas.sync", 3000, 500, 10000);
    }
    Core.Join(map);
    this.C.AddDrop("Elemental Binding");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    let sellEvery100 = Bot.Config.Get("SellEvery100");
    let stopAtMaxGold = Bot.Config.Get("StopAtMaxGold");
    while (!Bot.ShouldStop()) {
      if ((stopAtMaxGold && this.Ultra.CheckArmyProgressBool((() => (Bot.Player.Gold() >= 100000000)), syncPath))) {
        (Bot.Options.AggroMonsters = false);
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if ((Bot.Player.Cell() !== "r2")) {
        Bot.Map.Jump("r2", "Left");
        Bot.Wait.ForCellChange("r2");
      }
      Bot.Combat.Attack(this.GetPrismataTargetMapID());
      if (((!this.C.GoldMaxed && sellEvery100) && this.C.CheckInventory("Elemental Binding", 100))) {
        this.C.SellItem("Elemental Binding", true);
      }
      Bot.Sleep(500);
    }
  }
  EquipPresetClasses() {
    let entries = Array.from((([Bot.Config.Get("Class1"), Bot.Config.Get("Class2"), Bot.Config.Get("Class3"), Bot.Config.Get("Class4"), Bot.Config.Get("Class5"), Bot.Config.Get("Class6"), Bot.Config.Get("Class7")] || []).map(this.ParseClassEntry.bind(this)) || []).filter((e => !(!(e.ClassName) || String(e.ClassName).trim().length === 0))) || []);
    if ((entries.length === 0)) {
      return;
    }
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    let classNames = Array.from((entries || []).map((e => e.ClassName)) || []);
    let allowDuplicates = ((classNames.length < armySize) || ((classNames.Distinct(StringComparer.OrdinalIgnoreCase) || []).length < classNames.length));
    let classSlots = [];
    if ((entries.length >= armySize)) {
      (classSlots = Array.from((entries.Take(armySize) || []).map((e => [e.ClassName])) || []));
    } else {
      (classSlots = Array.from((Enumerable.Range(0, armySize) || []).map((_ => classNames)) || []));
    }
    let preferredAssignments = (entries || []).filter((e => !(!(e.Username) || String(e.Username).trim().length === 0))).GroupBy((e => e.Username), StringComparer.OrdinalIgnoreCase).ToDictionary((g => g.Key), (g => ((g || [])[0] ?? null).ClassName), StringComparer.OrdinalIgnoreCase);
    this.Ultra.EquipClassSync(classSlots, armySize, "army_prismatas_class-v2.sync", allowDuplicates, ((preferredAssignments.length > 0) ? preferredAssignments : null));
  }
  ParseClassEntry(raw) {
    if ((!(raw) || String(raw).trim().length === 0)) {
      return ["", ""];
    }
    let parts = String(raw || "").split(",");
    let className = String(parts[0] || "").trim();
    let username = ((parts.length > 1) ? String(parts[1] || "").trim() : "");
    return [className, username];
  }
  GetPrismataTargetMapID() {
    let currentTarget = Bot.Player.Target;
    if ((((currentTarget != null) && currentTarget.Alive) && (currentTarget.HP > 0))) {
      return currentTarget.MapID;
    }
    let nextTarget = (((Bot.Monsters.CurrentAvailableMonsters || []).filter((m => (((m != null) && m.Alive) && (m.HP > 0)))).OrderBy((m => m.MapID)) || [])[0] ?? null);
    return ((nextTarget?.MapID) ?? 1);
  }
  DoEnhs() {
    this.Enh.Apply();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyPristmasv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
