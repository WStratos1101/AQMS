// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/NewYear/Story/00DoAllNewYear.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/NewYear/CoreNewYear.js");

var DoAllNewYear = globalThis.DoAllNewYear = class DoAllNewYear {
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
    this.NY.DoAll();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllNewYear();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
