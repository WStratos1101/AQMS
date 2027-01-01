// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/BeastMaster[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BeastMaster = globalThis.BeastMaster = class BeastMaster {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBM();
    Core.SetOptions(false);
  }
  GetBM(rankUpClass = true) {
    if (Core.CheckInventory("BeastMaster")) {
      return;
    }
    this.Adv.BuyItem("northpointe", 976, "BeastMaster", 16031);
    if (rankUpClass) {
      this.Adv.RankUpClass("BeastMaster");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeastMaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
