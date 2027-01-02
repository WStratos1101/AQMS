// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/MasterRanger.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MasterRanger = globalThis.MasterRanger = class MasterRanger {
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
    this.GetMR();
    Core.SetOptions(false);
  }
  GetMR(rankUpClass = true) {
    if (Core.CheckInventory("Master Ranger")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Master Ranger");
      }
      return;
    }
    this.Adv.BuyItem("sandsea", 242, 7260, 5682);
    if (rankUpClass) {
      this.Adv.RankUpClass("Master Ranger");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MasterRanger();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
