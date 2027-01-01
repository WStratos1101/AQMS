// Transpiled by AQMS Roslyn AST Transpiler from Story/Fireisland/00DoAllFireisland.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/FireIsland/CoreFireIsland.js");

var DoAllFireisland = globalThis.DoAllFireisland = class DoAllFireisland {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get FI() { return __singleton("CoreFireIsland"); }
  set FI(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FI.CompleteFireIsland();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllFireisland();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
