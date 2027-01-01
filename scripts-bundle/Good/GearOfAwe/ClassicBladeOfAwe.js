// Transpiled by AQMS Roslyn AST Transpiler from Good/GearOfAwe/ClassicBladeOfAwe.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/DracoCon.js");
if (typeof Include === "function") Include("Other/TreasureHuntQuestRewards.js");

var ClassicBladeOfAwe = globalThis.ClassicBladeOfAwe = class ClassicBladeOfAwe {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get THQ() { return __singleton("TreasureHuntQuest"); }
  set THQ(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetCBoA();
    Core.SetOptions(false);
  }
  GetCBoA() {
    if (Core.CheckInventory("Classic Blade of Awe", false)) {
      return;
    }
    this.GetChest();
    Core.Logger("Getting Classic Blade of Awe");
    Core.AddDrop("Classic Blade of Awe");
    Core.EnsureAccept(9705);
    if (!Core.CheckInventory("Pearl Dragon Blade")) {
      this.Adv.BuyItem("vendorbooths", 730, "Pearl Dragon Blade");
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("aqlesson", "Akriloth", "Serpent Tongue", false);
    if (!Core.CheckInventory("Big 100K")) {
      this.Adv.BuyItem("swordhaven", 3, "Big 100K");
    }
    Core.HuntMonster("aqlesson", "Carnax", "Carnax Essence", 100, false);
    Core.EnsureComplete(9705);
  }
  GetChest() {
    if (Core.CheckInventory("Original Treasure Chest")) {
      return;
    }
    Core.Logger("Getting Original Treasure Chest");
    Core.AddDrop("Original Treasure Chest", "Wall Awe Plaque");
    Core.EquipClass(ClassType.Solo);
    if (!Bot.Quests.IsUnlocked(9704)) {
      Core.EnsureAccept(8757);
      Core.HuntMonster("banished", "Desterrat Moya", "Apocryphal Blade Of The Truth", false);
      Core.EnsureComplete(8757);
    }
    Core.EnsureAccept(9704);
    Core.HuntMonster("summon", "Blood minion", "Protector of Lore", false);
    this.THQ.DoQuest(true);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("marsh2", "Thrax Ironhide", "Tyrant Blade", false);
    Core.EnsureComplete(9704);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ClassicBladeOfAwe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
