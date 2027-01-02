// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/AlphaPirate.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/BlazeBeardStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/MergeShops/BlazeBeardMerge.js");

var AlphaPirate = globalThis.AlphaPirate = class AlphaPirate {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BBM() { return __singleton("BlazebeardMerge"); }
  set BBM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAlphaPirate();
    Core.SetOptions(false);
  }
  GetAlphaPirate(rankUpClass = true) {
    if ((Core.CheckInventory("Alpha Pirate") || !Core.isSeasonalMapActive("blazebeard"))) {
      return;
    }
    if (!Core.CheckInventory(["Alpha Pirate Class Token ", "Classic Alpha Pirate"], true)) {
      Core.Logger("This script *REQUIRES* the \u0060Classic ALpha Pirate\u0060 Class ( with 1 point into it ) to be able to do the \u0060Alpha Pirate\u0060 merge, cannot continue.");
      return;
    }
    this.BBM.BuyAllMerge("Alpha Pirate");
    if (rankUpClass) {
      this.Adv.RankUpClass("Alpha Pirate");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AlphaPirate();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
