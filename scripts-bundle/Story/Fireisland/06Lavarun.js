// Transpiled by AQMS Roslyn AST Transpiler from Story/Fireisland/06Lavarun.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/FireIsland/CoreFireIsland.js");

var Lavarun = globalThis.Lavarun = class Lavarun {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get FI() { return __singleton("CoreFireIsland"); }
  set FI(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FI.Lavarun();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Lavarun();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
