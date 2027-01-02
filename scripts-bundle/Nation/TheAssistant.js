// Transpiled by AQMS Roslyn AST Transpiler from Nation/TheAssistant.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var TheAssistant = globalThis.TheAssistant = class TheAssistant {
  constructor() {
    this.OptionsStorage = "TheAssistant";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.dothing();
    Core.SetOptions(false);
  }
  dothing() {
    if ((Bot.Config == null)) {
      Core.Logger("Config is null.");
      return;
    }
    if ((Bot.Config.Get("ChooseReward") === SwindlesReturnReward.None)) {
      return;
    }
    let Reward = Bot.Config.Get("ChooseReward");
    this.Nation.TheAssistant(null, 1000, true, Reward);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheAssistant();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
