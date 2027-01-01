// Transpiled by AQMS Roslyn AST Transpiler from Nation/EvolvedOrb/EvolvedShadowOrb[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var EvolvedShadowOrb = globalThis.EvolvedShadowOrb = class EvolvedShadowOrb {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetEvolvedShadowOrb();
    Core.SetOptions(false);
  }
  GetEvolvedShadowOrb() {
    if ((Core.CheckInventory("Evolved Shadow Orb") || !Core.IsMember)) {
      return;
    }
    this.Nation.ApprovalAndFavor(200, 0);
    this.Nation.FarmUni13(3);
    this.Nation.FarmVoucher(false);
    this.Nation.FarmVoucher(true);
    this.Nation.FarmTotemofNulgath(10);
    this.Nation.FarmGemofNulgath(20);
    Core.BuyItem("archportal", 1211, "Evolved Shadow Orb");
    Core.Logger(`Done, you have Shadow ball`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvolvedShadowOrb();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
