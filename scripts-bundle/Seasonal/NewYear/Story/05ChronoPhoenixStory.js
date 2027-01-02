// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/NewYear/Story/05ChronoPhoenixStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/NewYear/CoreNewYear.js");

var ChronoPhoenix = globalThis.ChronoPhoenix = class ChronoPhoenix {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get NY() { return __singleton("CoreNewYear"); }
  set NY(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.NY.ChronoPhoenix();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChronoPhoenix();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
