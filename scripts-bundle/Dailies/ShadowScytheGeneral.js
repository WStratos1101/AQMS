// Transpiled by AQMS Roslyn AST Transpiler from Dailies/ShadowScytheGeneral.cs
if (typeof Include === "function") Include("CoreDailies.js");

var ShadowScytheClassDaily = globalThis.ShadowScytheClassDaily = class ShadowScytheClassDaily {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Daily.ShadowScytheClass();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowScytheClassDaily();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
