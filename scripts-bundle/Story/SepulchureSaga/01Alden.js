// Transpiled by AQMS Roslyn AST Transpiler from Story/SepulchureSaga/01Alden.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/SepulchureSaga/CoreSepulchure.js");

var Alden = globalThis.Alden = class Alden {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CoreSS() { return __singleton("CoreSepulchure"); }
  set CoreSS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreSS.Alden();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Alden();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
