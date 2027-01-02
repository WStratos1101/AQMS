// Transpiled by AQMS Roslyn AST Transpiler from Nation/EvolvedOrb/EvolvedBloodOrb.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var EvolvedBloodOrb = globalThis.EvolvedBloodOrb = class EvolvedBloodOrb {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetEvolvedBloodOrb();
    Core.SetOptions(false);
  }
  GetEvolvedBloodOrb() {
    if (Core.CheckInventory("Evolved Blood Orb")) {
      return;
    }
    this.Nation.ApprovalAndFavor(200, 0);
    this.Nation.FarmUni13(3);
    this.Nation.FarmVoucher(false);
    this.Nation.FarmTotemofNulgath(10);
    this.Nation.FarmDiamondofNulgath(30);
    Core.BuyItem("archportal", 1211, 33196, 4181);
    Core.Logger(`Done, you have Blood ball`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvolvedBloodOrb();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
