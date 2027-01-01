// Transpiled by AQMS Roslyn AST Transpiler from Other/Materials/UndeadEnergy.cs
if (typeof Include === "function") Include("CoreFarms.js");

var UndeadEnergy = globalThis.UndeadEnergy = class UndeadEnergy {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.MaxUE();
    Core.SetOptions(false);
  }
  MaxUE(quant = 3) {
    this.Farm.BattleUnderB("Undead Energy");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UndeadEnergy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
