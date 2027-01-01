// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/ObsidianRock.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var ObsidianRock = globalThis.ObsidianRock = class ObsidianRock {
  constructor() {
    this.Core = Core;
  }
  get CL() { return __singleton("CoreLegion"); }
  set CL(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetObsidianRock();
    Core.SetOptions(false);
  }
  GetObsidianRock() {
    this.CL.ObsidianRock();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ObsidianRock();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
