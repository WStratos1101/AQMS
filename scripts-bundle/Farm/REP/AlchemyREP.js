// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/AlchemyREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AlchemyREP = globalThis.AlchemyREP = class AlchemyREP {
  constructor() {
    this.OptionsStorage = "AlchemyREP";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Dragon Runestone"));
    Core.SetOptions();
    this.Farm.AlchemyREP(10, Bot.Config.Get("goldMethod"));
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AlchemyREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
