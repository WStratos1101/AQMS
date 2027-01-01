// Transpiled by AQMS Roslyn AST Transpiler from Other/FreeBoosts/RepBoost.cs
if (typeof Include === "function") Include("CoreFarms.js");

var RepBoost = globalThis.RepBoost = class RepBoost {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["XREPUTATION Boost! (10 min)", "Fishing Dynamite"] || [])));
    Core.SetOptions();
    this.Farm.GetBoost("REP", 9999, true);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RepBoost();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
