// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/NewYear/Story/07ChronoForgeStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/NewYear/CoreNewYear.js");

var ChronoForge = globalThis.ChronoForge = class ChronoForge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get NY() { return __singleton("CoreNewYear"); }
  set NY(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.NY.ChronoForge();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChronoForge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
