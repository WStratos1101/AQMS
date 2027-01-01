// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/ShadowDragonShinobi.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/ShadowDragonShinobiMerge.js");

var ShadowDragonShinobi = globalThis.ShadowDragonShinobi = class ShadowDragonShinobi {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SDSM() { return __singleton("ShadowDragonShinobiMerge"); }
  set SDSM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if ((Core.CheckInventory("Shadow Dragon Shinobi") || !Core.isSeasonalMapActive("blackfridaywar"))) {
      Core.Logger((Core.CheckInventory("Shadow Dragon Shinobi") ? "You already own Shadow Dragon Shinobi class." : "This class is only available during the Black Friday event."));
      return;
    }
    this.SDSM.BuyAllMerge("Shadow Dragon Shinobi");
    if (rankUpClass) {
      this.Adv.RankUpClass("Shadow Dragon Shinobi");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowDragonShinobi();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
