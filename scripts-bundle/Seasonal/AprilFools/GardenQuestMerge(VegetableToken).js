// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/GardenQuestMerge(VegetableToken).cs

var GardenQuestMerge = globalThis.GardenQuestMerge = class GardenQuestMerge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Vegetable Token"));
    Core.SetOptions();
    this.GetVegetableTokens();
    Core.SetOptions(false);
  }
  GetVegetableTokens() {
    if (!Core.isSeasonalMapActive("gardenquest")) {
      return;
    }
    Core.AddDrop("Vegetable Token");
    Core.Logger(`Hunting For: Vegetable Token, ${Bot.Inventory.GetQuantity("Vegetable Token")}/300`);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Vegetable Token", 300))) {
      Core.EnsureAccept(8002);
      Core.HuntMonster("GardenQuest", "Angry Broccoli", "Roasted Broccoli", false);
      Core.EnsureComplete(8002);
      Core.Logger(`Vegetable Token: ${Bot.Inventory.GetQuantity("Vegetable Token")}/300`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GardenQuestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
