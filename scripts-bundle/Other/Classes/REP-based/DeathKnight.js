// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/DeathKnight.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DeathKnight = globalThis.DeathKnight = class DeathKnight {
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
    this.GetDK();
    Core.SetOptions(false);
  }
  GetDK(rankUpClass = true) {
    if ((Core.CheckInventory("DeathKnight") || !Core.IsMember)) {
      return;
    }
    this.Farm.DoomWoodREP();
    Core.BuyItem("necropolis", 408, "DeathKnight", 8079);
    if (rankUpClass) {
      this.Adv.RankUpClass("DeathKnight");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeathKnight();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
