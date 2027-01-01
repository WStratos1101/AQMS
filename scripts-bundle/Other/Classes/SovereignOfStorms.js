// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/SovereignOfStorms.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/FelixsGildedGearMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/LoughshineLootMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/LiaTaraHillLootMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/ColdThunderMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/LothianTreasuryMerge.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesMerge/QueenIona.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");

var SovereignOfStorms = globalThis.SovereignOfStorms = class SovereignOfStorms {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LTM() { return __singleton("LothianTreasuryMerge"); }
  set LTM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetSOS();
    Core.SetOptions(false);
  }
  GetSOS(rankUpClass = true) {
    if (Core.CheckInventory("Sovereign of Storms")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Sovereign of Storms");
      }
      return;
    }
    this.LTM.BuyAllMerge("Sovereign of Storms");
    if (!Core.CheckInventory("Sovereign of Storms")) {
      Core.CheckInventory("Lothian\u0027s Lightning");
      let lightning = Bot.Inventory.GetQuantity("Lothian\u0027s Lightning");
      Core.Logger(((lightning < 10) ? `Can't buy the class yet: Lothian's Lightning ${lightning}/10. Without membership or the "Queen Iona Bank Companion" pet it is limited to 1 per day, so run this again after the daily reset.` : "Can\u0027t buy the class yet, check the log above for what is missing."));
      return;
    }
    if (rankUpClass) {
      this.Adv.RankUpClass("Sovereign of Storms");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SovereignOfStorms();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
