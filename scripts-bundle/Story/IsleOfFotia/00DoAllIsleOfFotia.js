// Transpiled by AQMS Roslyn AST Transpiler from Story/IsleOfFotia/00DoAllIsleOfFotia.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/IsleOfFotia/CoreIsleOfFotia.js");

var DoAllIsleOfFotia = globalThis.DoAllIsleOfFotia = class DoAllIsleOfFotia {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CoreIsleOfFotia() { return __singleton("CoreIsleOfFotia"); }
  set CoreIsleOfFotia(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreIsleOfFotia.CompleteALL();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllIsleOfFotia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
