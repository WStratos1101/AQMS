// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/ExaltedSoulCleaver.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Legion/InfiniteLegionDarkCaster.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise3.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise4.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Legion/MergeShops/UndeadLegionMerge.js");

var ExaltedSoulCleaver = globalThis.ExaltedSoulCleaver = class ExaltedSoulCleaver {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get ULM() { return __singleton("UndeadLegionMerge"); }
  set ULM(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if (Core.CheckInventory("Exalted Soul Cleaver")) {
      Core.Logger("You already own Exalted Soul Cleaver class.");
      return;
    }
    this.ULM.BuyAllMerge("Exalted Soul Cleaver");
    if (rankUpClass) {
      this.Adv.RankUpClass("Exalted Soul Cleaver");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ExaltedSoulCleaver();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
