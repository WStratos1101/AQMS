// Transpiled by AQMS Roslyn AST Transpiler from Chaos/DrakathsArmor.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var DrakathArmorBot = globalThis.DrakathArmorBot = class DrakathArmorBot {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBoth();
    Core.SetOptions(false);
  }
  GetBoth() {
    this.DrakathOriginalArmor();
    if (!Core.CheckInventory("Original Drakath Armor")) {
      return;
    }
    this.DrakathArmor();
  }
  DrakathArmor() {
    if (Core.CheckInventory("Drakath Armor")) {
      return;
    }
    this.LOC.Complete13LOC();
    this.DrakathArmorQuest();
    if (!Core.CheckInventory(60796)) {
      return;
    }
    Core.Join("confrontation");
    if (Bot.ShouldStop()) {
      return;
    }
    Bot.Shops.Load(994);
    if ((!Bot.Shops.IsLoaded || (Bot.Shops.ID !== 994))) {
      Core.Logger("Could not load Drakath Armor shop 994. The quest reward token is already owned.");
      return;
    }
    Bot.Shops.BuyItem("Drakath Armor", 1);
    Bot.Wait.ForTrue((() => Bot.Inventory.Contains("Drakath Armor")), 20);
    if (!Core.CheckInventory("Drakath Armor")) {
      Core.Logger("Drakath Armor purchase failed with reward token 60796 present. Check the shop unlock and inventory space.");
    }
  }
  DrakathOriginalArmor() {
    if (Core.CheckInventory("Original Drakath Armor")) {
      return;
    }
    this.LOC.Complete13LOC();
    this.DrakathArmorQuest();
    if (!Core.CheckInventory(60796)) {
      return;
    }
    Core.Join("confrontation");
    if (Bot.ShouldStop()) {
      return;
    }
    Bot.Shops.Load(994);
    if ((!Bot.Shops.IsLoaded || (Bot.Shops.ID !== 994))) {
      Core.Logger("Could not load Drakath Armor shop 994. The quest reward token is already owned.");
      return;
    }
    Bot.Shops.BuyItem("Original Drakath Armor", 1);
    Bot.Wait.ForTrue((() => Bot.Inventory.Contains("Original Drakath Armor")), 20);
    if (!Core.CheckInventory("Original Drakath Armor")) {
      Core.Logger("Original Drakath Armor purchase failed with reward token 60796 present. Check the shop unlock and inventory space.");
    }
  }
  DrakathArmorQuest() {
    if (Core.CheckInventory(60796)) {
      return;
    }
    Core.AddDrop("Dage\u0027s Scroll Fragment", "Treasure Chest", "Face of Chaos", "Get Your Original Drakath\u0027s Armor");
    Core.EnsureAccept(3882);
    Core.Logger("Getting Quest Accept Requirement: Blinding Light of Destiny");
    this.BLOD.BlindingLightOfDestiny(BLODMethod.Fewest_Hours);
    if (!Core.CheckInventory("Blinding Light of Destiny")) {
      Core.Logger("You do not own \u0022Blinding Light of Destiny\u0022. We\u0027ll Farm the materials, but you still need top run this again to get BLoD.");
    }
    this.Farm.ChaosREP();
    this.Farm.BladeofAweREP(6, true);
    this.Nation.FarmUni13(3);
    this.Adv.BuyItem("hyperspace", 194, "Le Chocolat");
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("swordhavenundead", "Left", "Right", "*", "Treasure Chest", 100, false);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("ultradrakath", "r1", "Left", "Champion of Chaos", "Face of Chaos", false, true);
    if (!Core.CheckInventory("Dage\u0027s Scroll Fragment", 13)) {
      this.Daily.DagesScrollFragment();
      if (!Core.CheckInventory("Dage\u0027s Scroll Fragment", 13)) {
        Core.Logger("Build Drakath Armor needs 13 Dage scroll fragments before turn-in. The daily did not provide enough. Run again when more are available.");
        return;
      }
    }
    if ((Core.CheckInventory("Dage\u0027s Scroll Fragment", 13) && Core.CheckInventory("Blinding Light of Destiny"))) {
      Core.EnsureAccept(3882);
      if (!Bot.Quests.IsInProgress(3882)) {
        Core.Logger("Build Drakath Armor quest 3882 could not be accepted. The armor purchase was skipped.");
        return;
      }
      Core.EnsureComplete(3882);
      Bot.Wait.ForPickup(60796);
      if (!Core.CheckInventory(60796)) {
        Core.Logger(`Build Drakath Armor turn-in did not yield reward token 60796. Current Dage scroll fragments: ${Bot.Inventory.GetQuantity("Dage\u0027s Scroll Fragment")}. Check the quest turn-in and reward pickup before farming more fragments.`);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DrakathArmorBot();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
