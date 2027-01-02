// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/NewYear/Story/08PossibilityStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/NewYear/CoreNewYear.js");

var Possibility = globalThis.Possibility = class Possibility {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get NY() { return __singleton("CoreNewYear"); }
  set NY(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.NY.Possibility();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Possibility();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
