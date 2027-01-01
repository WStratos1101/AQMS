// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Members-CLasses/AlphaOmega[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AlphaOmega = globalThis.AlphaOmega = class AlphaOmega {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAlphaOmega();
    Core.SetOptions(false);
  }
  GetAlphaOmega(rankUpClass = true) {
    if ((Core.CheckInventory("Alpha Omega") || !Core.IsMember)) {
      return;
    }
    this.Farm.BludrutBrawlBoss("Combat Trophy", 300);
    Core.BuyItem("digitalmain", 561, "Alpha Omega");
    if (rankUpClass) {
      this.Adv.RankUpClass("Alpha Omega");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AlphaOmega();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
