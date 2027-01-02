// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowsOfChaos/07BrightChaos.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var BrightChaos = globalThis.BrightChaos = class BrightChaos {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreSoC() { return __singleton("CoreSoC"); }
  set CoreSoC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreSoC.BrightChaos();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BrightChaos();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
