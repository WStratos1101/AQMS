// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/LuckyDay/Pooka'sGiftsMerge(GoldenClover,GoldenOakLeaf,EnchantedGold).cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/LuckyDay/Pooka.js");

var PookasGiftsMerge = globalThis.PookasGiftsMerge = class PookasGiftsMerge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Pooka() { return __singleton("PookaStory"); }
  set Pooka(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGiftItems();
    Core.SetOptions(false);
  }
  GetGiftItems() {
    if (!Core.isSeasonalMapActive("pooka")) {
      return;
    }
    Core.AddDrop("Golden Clover", "Golden Oak Leaf", "Enchanted Gold");
    this.Pooka.CompletePooka();
    while ((!Bot.ShouldStop() && !Core.CheckInventory(["Golden Clover", "Golden Oak Leaf", "Enchanted Gold"], 100))) {
      if (!Core.CheckInventory("Golden Clover", 100)) {
        Core.EnsureAccept(7963);
        Core.HuntMonster("pooka", "Sneevilchaun", "Lucky Clover", 10);
        Core.EnsureComplete(7963);
      }
      if (!Core.CheckInventory("Golden Oak Leaf", 100)) {
        Core.EnsureAccept(7964);
        Core.EnsureAccept(7965);
        Core.HuntMonster("pooka", "Lucky Treeant", "Oak Leaf", 6);
        Core.EnsureComplete(7964);
      }
      if (!Core.CheckInventory("Enchanted Gold", 100)) {
        Core.HuntMonster("pooka", "Lucky Treeant", "Treeant Wood", 5);
        Core.HuntMonster("pooka", "Faerie", "Can of Gold Paint");
        Core.EnsureComplete(7965);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PookasGiftsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
