// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowsOfWar/05BlackseaKeep.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var BlackseaKeep = globalThis.BlackseaKeep = class BlackseaKeep {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SoW.BlackseaKeep();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlackseaKeep();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
