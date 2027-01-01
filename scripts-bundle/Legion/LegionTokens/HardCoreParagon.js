// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionTokens/HardCoreParagon.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var HardCoreParagonLTs = globalThis.HardCoreParagonLTs = class HardCoreParagonLTs {
  constructor() {
    this.Core = Core;
  }
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Legion.LTHardCoreParagon();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HardCoreParagonLTs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
