// Transpiled by AQMS Roslyn AST Transpiler from Story/AgeOfRuin/21FortLuma.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var FortLuma = globalThis.FortLuma = class FortLuma {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.AOR.FortLuma();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FortLuma();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
