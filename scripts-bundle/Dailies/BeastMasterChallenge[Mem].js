// Transpiled by AQMS Roslyn AST Transpiler from Dailies/BeastMasterChallenge[Mem].cs
if (typeof Include === "function") Include("CoreDailies.js");

var BeastMasterChallenge = globalThis.BeastMasterChallenge = class BeastMasterChallenge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Daily.BeastMasterChallenge();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeastMasterChallenge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
