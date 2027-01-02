// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/EternalInversionist.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var EternalInversionist = globalThis.EternalInversionist = class EternalInversionist {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetEI();
    Core.SetOptions(false);
  }
  GetEI(rankUpClass = true) {
    if (Core.CheckInventory(35602)) {
      return;
    }
    this.TOD.FourthDimensionalPyramid();
    this.Adv.BuyItem("fourdpyramid", 1275, "Eternal Inversionist", 21138);
    if (rankUpClass) {
      this.Adv.GearStore(true);
      Core.Equip("Eternal Inversionist");
      this.Adv.RankUpClass("Eternal Inversionist");
      this.Adv.GearStore(true, true);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EternalInversionist();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
