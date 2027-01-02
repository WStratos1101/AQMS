// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/01HarvestStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var HarvestStory = globalThis.HarvestStory = class HarvestStory {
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
    this.HarvestDay.Harvest();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HarvestStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
