// Transpiled by AQMS Roslyn AST Transpiler from Nation/EvolvedOrb/EvolvedHexOrb.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var EvolvedHexOrb = globalThis.EvolvedHexOrb = class EvolvedHexOrb {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetEvolvedHexOrb();
    Core.SetOptions(false);
  }
  GetEvolvedHexOrb() {
    if (Core.CheckInventory("Evolved Hex Orb")) {
      return;
    }
    this.Nation.ApprovalAndFavor(200, 0);
    this.Nation.FarmUni13(3);
    this.Nation.FarmVoucher(false);
    this.Nation.FarmTotemofNulgath(10);
    this.Nation.FarmDarkCrystalShard(30);
    this.Nation.FarmTaintedGem(30);
    Core.BuyItem("archportal", 1211, "Evolved Hex Orb");
    Core.Logger(`Done, you have Hex ball`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvolvedHexOrb();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
