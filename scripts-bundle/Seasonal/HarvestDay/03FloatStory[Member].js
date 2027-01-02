// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/03FloatStory[Member].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var FloatStory = globalThis.FloatStory = class FloatStory {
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
    this.HarvestDay.Float();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FloatStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
