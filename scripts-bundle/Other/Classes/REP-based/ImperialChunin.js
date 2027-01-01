// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/ImperialChunin.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ImperialChunin = globalThis.ImperialChunin = class ImperialChunin {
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
    this.GetIC();
    Core.SetOptions(false);
  }
  GetIC(rankUpClass = true) {
    if (Core.CheckInventory("Imperial Chunin")) {
      return;
    }
    this.Farm.YokaiREP();
    Core.BuyItem("dragonkoiz", 95, "Imperial Chunin");
    if (rankUpClass) {
      this.Adv.RankUpClass("Imperial Chunin");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ImperialChunin();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
