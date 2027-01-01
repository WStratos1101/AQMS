// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/EmblemofDage.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var EmblemofDage = globalThis.EmblemofDage = class EmblemofDage {
  constructor() {
    this.Core = Core;
  }
  get CL() { return __singleton("CoreLegion"); }
  set CL(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetEmblemofDage();
    Core.SetOptions(false);
  }
  GetEmblemofDage() {
    this.CL.EmblemofDage();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EmblemofDage();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
