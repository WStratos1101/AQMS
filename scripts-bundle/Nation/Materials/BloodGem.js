// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/BloodGem.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var HydraLevel = globalThis.HydraLevel = { Head_85: 85, Head_90: 90 };
var BloodGem = globalThis.BloodGem = class BloodGem {
  constructor() {
    this.OptionsStorage = "BloodGems";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SetupHydras();
    Core.SetOptions(false);
  }
  SetupHydras() {
    let Endless = Bot.Config.Get("Endless");
    let HydraLevel = Bot.Config.Get("HydraLevel");
    if (Bot.Config.Get("BloodyChaos")) {
      this.Nation.BloodyChaos(100, false, HydraLevel, Endless);
    } else {
      this.Nation.FarmBloodGem(100, HydraLevel);
    }
  }
};
BloodGem.HydraLevel = HydraLevel;
BloodGem.prototype.HydraLevel = HydraLevel;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodGem();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
