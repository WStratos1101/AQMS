// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ChallengeBosses/NightBanev3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var ItemToFarm = globalThis.ItemToFarm = { All: 0, Nightbanes_Essence: 73862, Insatiable_Hunger: 73361, Chest_Plate: 40066, Starlit_Journal_Page_3: 56682 };
var NightBanev2 = globalThis.NightBanev2 = class NightBanev2 {
  constructor() {
    this._fbsMuteFile = "";
    this.DontPreconfigure = true;
    this.OptionsStorage = "NightBane-v3";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  get quantityToFarm() { return Bot.Config.Get("Quantity"); }
  set quantityToFarm(_v) {}
  get selectedItem() { return __singleton("ItemToFarm"); }
  set selectedItem(_v) {}
  get ArmySize() { return Math.Max(1, Bot.Config.Get("ArmySize")); }
  set ArmySize(_v) {}
  get usePotions() { return Bot.Config.Get("UsePotions"); }
  set usePotions(_v) {}
  GetQuantity(item) {
    return ((item === ItemToFarm.Starlit_Journal_Page_3) ? 10 : this.quantityToFarm);
  }
  ScriptMain(bot) {
    this.C.SetOptions(true);
    (this._fbsMuteFile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua", "fbs_mute.sync"));
    try {
      File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
    } catch (_err) {
    }
    Core.Boot();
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
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "nightbane_class-v3.sync");
  }
  Prep() {
    this.EquipPresetClasses();
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant);
      this.Pots.UseRecommendedPotions(potionQuant, false);
    }
    Bot.Sleep(2500);
  }
  Fight() {
    let map = "voidNightBane";
    let boss = "NightBane";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("NightBaneWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("NightBaneWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.EnsureAcceptmultiple(9418, 7713);
    this.C.AddDrop("Nightbane\u0027s ??? Essence", "Insatiable Hunger", "Chest Plate", "Starlit Journal Page 3 Scraps");
    Core.Join(map);
    this.Ultra.WaitForArmy((this.ArmySize - 1), "NightBane.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    this.C.Logger("Fight start synced.");
    let armyWipeDetected = false;
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      let allDead = UltraGeneral.IsWholeArmyDead(this.Ultra, Bot, wipeDeadSyncPath);
      if (allDead) {
        if (!armyWipeDetected) {
          this.C.Logger("Army wipe detected \u2014 all clients dead.");
        }
        (armyWipeDetected = true);
      }
      if (armyWipeDetected) {
        let allAlive = UltraGeneral.IsWholeArmyAlive(this.Ultra, Bot, wipeAliveSyncPath);
        if (allAlive) {
          this.C.Logger("Army wipe recovered \u2014 all clients alive again.");
          this.Ultra.ClearSyncFile(wipeDeadSyncPath);
          this.Ultra.ClearSyncFile(wipeAliveSyncPath);
          Bot.Combat.CancelTarget();
          (armyWipeDetected = false);
          this.C.Logger("Army wipe recovered \u2014 resuming fight.");
          continue;
        }
        Bot.Combat.CancelTarget();
        this.C.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
        Bot.Sleep(250);
        continue;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => this.InventoryHasItems()), syncPath)) {
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8547);
        this.Ultra.JoinHouse();
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if (!this.HasBossTarget(boss)) {
        Bot.Combat.Attack(boss);
      }
      if (this.usePotions) {
        this.Pots.ActivateEquippedPotion();
      }
      Bot.Sleep(100);
    }
  }
  HasBossTarget(boss) {
    return (Bot.Player.HasTarget && (String((Bot.Player.Target?.Name) || "").toLowerCase() === String(boss || "").toLowerCase()));
  }
  InventoryHasItems() {
    if ((this.selectedItem === ItemToFarm.All)) {
      return ((Enum.GetValues() || []).filter((i => (i !== ItemToFarm.All))) || []).every((i => Bot.Inventory.Contains(i, this.GetQuantity(i))));
    }
    return Bot.Inventory.Contains(this.selectedItem, this.GetQuantity(this.selectedItem));
  }
  DoEnhs() {
    return this.Enh.Apply();
  }
};
NightBanev2.ItemToFarm = ItemToFarm;
NightBanev2.prototype.ItemToFarm = ItemToFarm;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NightBanev2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
