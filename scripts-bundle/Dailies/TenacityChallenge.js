// Transpiled by AQMS Roslyn AST Transpiler from Dailies/TenacityChallenge.cs
if (typeof Include === "function") Include("CoreDailies.js");

var TenacityChallenge = globalThis.TenacityChallenge = class TenacityChallenge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Daily.TenacityChallenge();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TenacityChallenge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
