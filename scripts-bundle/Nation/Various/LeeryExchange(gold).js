// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/LeeryExchange(gold).cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreFarms.js");

var leeryExchange = globalThis.leeryExchange = class leeryExchange {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...([this.Nation.Uni(13), "Diamond of Nulgath", "Relic of Chaos"] || [])));
    Core.SetOptions();
    this.Nation.LeeryExchangeGold();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new leeryExchange();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
