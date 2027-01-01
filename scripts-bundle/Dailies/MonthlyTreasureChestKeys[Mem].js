// Transpiled by AQMS Roslyn AST Transpiler from Dailies/MonthlyTreasureChestKeys[Mem].cs
if (typeof Include === "function") Include("CoreDailies.js");

var MonthlyTreasureChestKeys = globalThis.MonthlyTreasureChestKeys = class MonthlyTreasureChestKeys {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Daily.MonthlyTreasureChestKeys();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MonthlyTreasureChestKeys();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
