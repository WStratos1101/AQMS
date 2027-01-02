// Transpiled by AQMS Roslyn AST Transpiler from Dailies/HardCoreMetals[Mem].cs
if (typeof Include === "function") Include("CoreDailies.js");

var HardCoreMetals = globalThis.HardCoreMetals = class HardCoreMetals {
  constructor() {
    this.OptionsStorage = "HardCoreMetals[mem](Daily)";
    this.DontPreconfigure = true;
    this.Options = [({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Daily.HardCoreMetals([String(Bot.Config.Get("metals"))], 10, false);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HardCoreMetals();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
