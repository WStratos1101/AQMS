// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/UndeadSlayer[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UndeadSlayer = globalThis.UndeadSlayer = class UndeadSlayer {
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
    this.GetUS();
    Core.SetOptions(false);
  }
  GetUS(rankUpClass = true) {
    if (Core.CheckInventory("UndeadSlayer")) {
      return;
    }
    if (!Core.IsMember) {
      return;
    }
    this.Farm.DoomWoodREP();
    Core.BuyItem("necropolis", 408, "UndeadSlayer");
    if (rankUpClass) {
      this.Adv.RankUpClass("UndeadSlayer");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UndeadSlayer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
