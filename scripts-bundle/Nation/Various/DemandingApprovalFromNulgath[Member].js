// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/DemandingApprovalFromNulgath[Member].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var DemandingApprovalFromNulgath = globalThis.DemandingApprovalFromNulgath = class DemandingApprovalFromNulgath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Nation.GemStoneReceiptOfNulgath();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DemandingApprovalFromNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
