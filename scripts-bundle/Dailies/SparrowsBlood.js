// Transpiled by AQMS Roslyn AST Transpiler from Dailies/SparrowsBlood.cs
if (typeof Include === "function") Include("CoreDailies.js");

var SparrowsBlood = globalThis.SparrowsBlood = class SparrowsBlood {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Daily.SparrowsBlood();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SparrowsBlood();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
