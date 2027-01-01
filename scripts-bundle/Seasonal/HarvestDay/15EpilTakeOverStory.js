// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/15EpilTakeOverStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var EpilTakeOverStory = globalThis.EpilTakeOverStory = class EpilTakeOverStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HarvestDay.EpilTakeOver();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EpilTakeOverStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
