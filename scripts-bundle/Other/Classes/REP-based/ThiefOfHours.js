// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/ThiefOfHours.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ThiefOfHours = globalThis.ThiefOfHours = class ThiefOfHours {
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
    this.GetToH();
    Core.SetOptions(false);
  }
  GetToH(rankUpClass = true) {
    if (Core.CheckInventory("Thief of Hours")) {
      return;
    }
    this.Farm.ChronoSpanREP();
    Core.BuyItem("thespan", 439, "Thief of Hours");
    if (rankUpClass) {
      this.Adv.RankUpClass("Thief of Hours");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThiefOfHours();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
