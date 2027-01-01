// Transpiled by AQMS Roslyn AST Transpiler from Story/IsleOfFotia/03Styx.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/IsleOfFotia/CoreIsleOfFotia.js");

var Styx = globalThis.Styx = class Styx {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreIsleOfFotia() { return __singleton("CoreIsleOfFotia"); }
  set CoreIsleOfFotia(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreIsleOfFotia.Styx();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Styx();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
