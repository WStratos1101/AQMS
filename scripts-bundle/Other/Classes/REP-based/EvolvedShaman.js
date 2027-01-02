// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/EvolvedShaman.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var EvolvedShaman = globalThis.EvolvedShaman = class EvolvedShaman {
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
    this.GetES();
    Core.SetOptions(false);
  }
  GetES(rankUpClass = true) {
    if (Core.CheckInventory("Evolved Shaman")) {
      return;
    }
    this.Farm.ArcangroveREP();
    Core.BuyItem("arcangrove", 214, "Evolved Shaman", 6396);
    if (rankUpClass) {
      this.Adv.RankUpClass("Evolved Shaman");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvolvedShaman();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
