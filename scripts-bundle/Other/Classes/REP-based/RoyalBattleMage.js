// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/RoyalBattleMage.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var RoyalBattleMage = globalThis.RoyalBattleMage = class RoyalBattleMage {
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
    this.GetRBM();
    Core.SetOptions(false);
  }
  GetRBM(rankUpClass = true) {
    if (Core.CheckInventory("Royal BattleMage")) {
      return;
    }
    this.Adv.BuyItem("castle", 702, "Royal BattleMage");
    if (rankUpClass) {
      this.Adv.RankUpClass("Royal BattleMage");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RoyalBattleMage();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
