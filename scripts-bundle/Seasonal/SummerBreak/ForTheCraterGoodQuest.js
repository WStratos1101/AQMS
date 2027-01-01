// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/ForTheCraterGoodQuest.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/SummerBreak/CraterHouseMerge.js");

var ForTheCraterGood = globalThis.ForTheCraterGood = class ForTheCraterGood {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CHM() { return __singleton("CraterHouseMerge"); }
  set CHM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(false);
  }
  DoQuest() {
    if ((Core.CheckInventory(Core.QuestRewards(9782), false) || !Core.isSeasonalMapActive("summerbreak"))) {
      return;
    }
    if (!Core.CheckInventory("Big Crater")) {
      Core.Logger("Big Crater is missing. Buying it now.");
      this.CHM.BuyAllMerge("Big Crater");
    }
    Core.AddDrop(Core.QuestRewards(9782));
    Core.EnsureAccept(9782);
    if (!Core.CheckInventory("Space Helm")) {
      Core.EquipClass(ClassType.Farm);
      Core.AddDrop("Space Helm");
      Core.EnsureAccept(2855);
      Core.HuntMonster("j6moon", "Space Raptor", "Note from J6");
      Core.EnsureComplete(2855);
    }
    if (!Core.CheckInventory("Ultimate Security Bot Defeated", 600)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1176);
      Core.HuntMonster("moonyardb", "Robo Guard", "Ultimate Security Bot Defeated", 600, false);
      Bot.Quests.UnregisterQuests(1176);
    }
    if (!Core.CheckInventory("Kua-Toa Dagger")) {
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("uppercity", "Drow Assassin", "Kua-Toa Dagger", 1, false);
    }
    if (!Core.CheckInventory("Enchanted Titan Helm \u002B15")) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("darkheart", "Gaiazor", "Enchanted Titan Helm \u002B15", 1, false);
    }
    if (!Core.CheckInventory(30203)) {
      Core.EquipClass(ClassType.Solo);
      Bot.Quests.UpdateQuest(4361);
      Core.FarmingLogger("Living Tree Titan");
      while (!Core.CheckInventory(30203)) {
        Core.HuntMonster("treetitanbattle", "Dakka the Dire Dragon", false);
      }
    }
    Core.EnsureComplete(9782);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ForTheCraterGood();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
