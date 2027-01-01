// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/BoneSigil.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var BoneSigil = globalThis.BoneSigil = class BoneSigil {
  constructor() {
    this.Core = Core;
  }
  get CL() { return __singleton("CoreLegion"); }
  set CL(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBoneSigil();
    Core.SetOptions(false);
  }
  GetBoneSigil() {
    this.CL.BoneSigil();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BoneSigil();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
