// Transpiled by AQMS Roslyn AST Transpiler from Story/Fireisland/08Nightmare[Member].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/FireIsland/CoreFireIsland.js");

var Nightmare = globalThis.Nightmare = class Nightmare {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get FI() { return __singleton("CoreFireIsland"); }
  set FI(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FI.Nightmare();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Nightmare();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
