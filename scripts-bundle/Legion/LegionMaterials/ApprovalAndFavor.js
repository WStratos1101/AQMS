// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/ApprovalAndFavor.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var DageApprovalAndFavor = globalThis.DageApprovalAndFavor = class DageApprovalAndFavor {
  constructor() {
    this.Core = Core;
  }
  get CL() { return __singleton("CoreLegion"); }
  set CL(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDageApprovalAndFavor();
    Core.SetOptions(false);
  }
  GetDageApprovalAndFavor() {
    this.CL.ApprovalAndFavor();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DageApprovalAndFavor();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
