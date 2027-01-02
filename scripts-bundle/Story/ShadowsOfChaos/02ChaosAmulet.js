// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowsOfChaos/02ChaosAmulet.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var ChaosAmulet = globalThis.ChaosAmulet = class ChaosAmulet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreSoC() { return __singleton("CoreSoC"); }
  set CoreSoC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreSoC.ChaosAmulet();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChaosAmulet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
