// Transpiled by AQMS Roslyn AST Transpiler from ShadowsOfWar/CoreSoWMats.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var CoreSoWMats = globalThis.CoreSoWMats = class CoreSoWMats {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(Bot) {
    return Core.RunCore();
  }
  DragonsTear() {
    if (Core.CheckInventory("Dragon\u0027s Tear")) {
      return;
    }
    Core.FarmingLogger("Dragon\u0027s Tear", 1);
    this.Willpower(10);
    this.GarishRemnant(30);
    this.PrismaticSeams(100);
    this.UnboundThread(30);
    this.Acquiescence(25);
    this.ElementalCore(40);
    this.Adv.BuyItem("manacradle", 2242, "Dragon\u0027s Tear");
  }
  Acquiescence(Quantity = 1000) {
    if (Core.CheckInventory("Acquiescence", Quantity)) {
      return;
    }
    this.SoW.ShadowFlame();
    Core.FarmingLogger("Acquiescence", Quantity);
    Core.AddDrop("Acquiescence");
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(8966);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Acquiescence", Quantity))) {
      Core.HuntMonster("worldscore", "Elemental Attempt", "Cracked Elemental Stone", 14, false);
      Core.HuntMonster("worldscore", "Crystalized Mana", "Crystalized Tooth", 14, false);
      Core.HuntMonster("worldscore", "Mask of Tranquility", "Creator\u0027s Favor", 1, false);
    }
    Bot.Wait.ForPickup("Acquiescence");
    Core.CancelRegisteredQuests();
  }
  ElementalCore(Quantity = 500) {
    if (Core.CheckInventory("Elemental Core", Quantity)) {
      return;
    }
    this.SoW.ManaCradle();
    if (!Core.isCompletedBefore(9126)) {
      Core.Logger("Once Upon Another Time 9126, missing quest progress (Group Boss - skua no can do)");
      return;
    }
    Core.FarmingLogger("Elemental Core", Quantity);
    Core.AddDrop("Elemental Core");
    this.Adv.GearStore(true);
    Core.UseBossClass();
    Core.RegisterQuests(9126);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Elemental Core", Quantity))) {
      Core.HuntMonster("manacradle", "Dark Tainted Mana", "Elemental Tear", 20, false);
      Core.HuntMonster("manacradle", "Malgor", "Weathered Armor Shard", false);
      Core.HuntMonster("manacradle", "The Mainyu", "Licorice Scale", false);
    }
    Bot.Wait.ForPickup("Elemental Core");
    Core.CancelRegisteredQuests();
    this.Adv.GearStore(true, true);
  }
  GarishRemnant(Quantity = 1000) {
    if (Core.CheckInventory("Garish Remnant", Quantity)) {
      return;
    }
    this.SoW.Timekeep();
    Core.FarmingLogger("Garish Remnant", Quantity);
    Core.AddDrop("Garish Remnant");
    Core.RegisterQuests(8813);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Garish Remnant", Quantity))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("Timekeep", "Mal-formed Gar", "Gar\u0027s Resignation Letter", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("Timekeep", "Mumbler", "Mumbler Drool", 8, false);
      Core.HuntMonster("Timekeep", "Decaying Locust", "Locust Wings", 8, false);
    }
    Bot.Wait.ForPickup("Garish Remnant");
    Core.CancelRegisteredQuests();
  }
  PrismaticSeams(Quantity = 2000) {
    if (Core.CheckInventory("Prismatic Seams", Quantity)) {
      Core.Logger(`You already have ${Quantity} Prismatic Seams, skipping farming.`);
      return;
    }
    this.SoW.TimestreamWar();
    Core.FarmingLogger("Prismatic Seams", Quantity);
    Core.AddDrop("Prismatic Seams");
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8814, 8815);
    Core.KillMonster("Streamwar", "r3a", "Left", "*", "Prismatic Seams", Quantity, false, false);
    Bot.Wait.ForPickup("Prismatic Seams");
    Core.CancelRegisteredQuests();
  }
  UnboundThread(Quantity = 1000) {
    if (Core.CheckInventory("Unbound Thread", Quantity)) {
      return;
    }
    this.SoW.DeadLines();
    Core.FarmingLogger("Unbound Thread", Quantity);
    Core.AddDrop("Unbound Thread");
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(8869);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Unbound Thread", Quantity))) {
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("DeadLines", "Frenzied Mana", "Captured Mana", 8, false);
      Core.HuntMonster("DeadLines", "Shadowfall Warrior", "Armor Scrap", 8, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("DeadLines", "Eternal Dragon", "Eternal Dragon Scale", false);
    }
    Bot.Wait.ForPickup("Unbound Thread");
    Core.CancelRegisteredQuests();
  }
  Willpower(Quantity = 1000) {
    if (Core.CheckInventory("Willpower", Quantity)) {
      return;
    }
    this.SoW.RuinedCrown();
    Core.FarmingLogger("Willpower", Quantity);
    Core.AddDrop("Willpower");
    Core.RegisterQuests(8788);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Willpower", Quantity))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("ruinedcrown", "Calamitous Warlic", "Warlic\u0027s Favor", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("ruinedcrown", "Frenzied Mana", "Mana Residue", 8, false);
      Core.HuntMonster("ruinedcrown", "Mana-Burdened Mage", "Mage\u0027s Blood Sample", 8, false);
    }
    Bot.Wait.ForPickup("Willpower");
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreSoWMats();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
