// Transpiled by AQMS Roslyn AST Transpiler from Story/IsleOfFotia/02UnderRealm.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/IsleOfFotia/CoreIsleOfFotia.js");

var UnderRealm = globalThis.UnderRealm = class UnderRealm {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreIsleOfFotia() { return __singleton("CoreIsleOfFotia"); }
  set CoreIsleOfFotia(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreIsleOfFotia.UnderRealm();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnderRealm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
