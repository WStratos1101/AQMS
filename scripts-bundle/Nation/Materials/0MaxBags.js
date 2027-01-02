// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/0MaxBags.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var MaxItems = globalThis.MaxItems = class MaxItems {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...((this.Nation.bagDrops || []).slice(0, 9) || [])));
    Core.SetOptions();
    this.MaxBags();
    Core.SetOptions(false);
  }
  MaxBags() {
    Core.AddDrop((this.Nation.bagDrops || []).slice(0, 9));
    this.Nation.FarmBloodGem();
    this.Nation.FarmDarkCrystalShard();
    this.Nation.FarmDiamondofNulgath();
    this.Nation.FarmTotemofNulgath();
    this.Nation.FarmGemofNulgath();
    this.Nation.FarmTaintedGem();
    this.Nation.FarmUni10();
    this.Nation.FarmUni13();
    this.Nation.FarmVoucher(true);
    this.Nation.FarmVoucher(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MaxItems();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
