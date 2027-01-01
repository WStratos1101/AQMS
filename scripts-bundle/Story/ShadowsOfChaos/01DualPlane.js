// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowsOfChaos/01DualPlane.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");

var DualPlane = globalThis.DualPlane = class DualPlane {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreSoC() { return __singleton("CoreSoC"); }
  set CoreSoC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreSoC.DualPlane();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DualPlane();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
