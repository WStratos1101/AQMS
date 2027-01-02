// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/16BirdsWithHarmsStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var BirdsWithHarmsStory = globalThis.BirdsWithHarmsStory = class BirdsWithHarmsStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HarvestDay.BirdsWithHarms();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BirdsWithHarmsStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
