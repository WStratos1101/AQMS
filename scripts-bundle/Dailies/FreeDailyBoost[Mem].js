// Transpiled by AQMS Roslyn AST Transpiler from Dailies/FreeDailyBoost[Mem].cs
if (typeof Include === "function") Include("CoreDailies.js");

var FreeDailyBoost = globalThis.FreeDailyBoost = class FreeDailyBoost {
  constructor() {
    this.OptionsStorage = "FreeDailyBoost(mem)";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    let selectedReward = Bot.Config.Get("BoostReward");
    this.Daily.FreeDailyBoost(selectedReward);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FreeDailyBoost();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
