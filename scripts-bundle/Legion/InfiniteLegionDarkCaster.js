// Transpiled by AQMS Roslyn AST Transpiler from Legion/InfiniteLegionDarkCaster.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var InfiniteLegionDC = globalThis.InfiniteLegionDC = class InfiniteLegionDC {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetILDC();
    Core.SetOptions(false);
  }
  GetILDC(rankUpClass = true) {
    if (Core.CheckInventory("Infinite Legion Dark Caster")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Infinite Legion Dark Caster");
      }
      return;
    }
    this.Legion.FarmLegionToken(2000);
    Core.BuyItem("underworld", 238, "Infinite Legion Dark Caster");
    if (rankUpClass) {
      this.Adv.RankUpClass("Infinite Legion Dark Caster");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InfiniteLegionDC();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
