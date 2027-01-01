// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/ApprovalAndFavor.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var ApprovalAndFavor = globalThis.ApprovalAndFavor = class ApprovalAndFavor {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Nation.ApprovalAndFavor();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ApprovalAndFavor();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
