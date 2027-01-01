// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/VoucherofNulgath(non-member).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var VoucherofNulgathNonMem = globalThis.VoucherofNulgathNonMem = class VoucherofNulgathNonMem {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Nation.FarmVoucher(false);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoucherofNulgathNonMem();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
