// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/Shaman.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Shaman = globalThis.Shaman = class Shaman {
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
    this.GetShaman();
    Core.SetOptions(false);
  }
  GetShaman(rankUpClass = true) {
    if (Core.CheckInventory("Shaman")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Shaman");
      }
      return;
    }
    this.Adv.BuyItem("arcangrove", 214, 5765, 4799);
    if (rankUpClass) {
      this.Adv.RankUpClass("Shaman");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Shaman();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
