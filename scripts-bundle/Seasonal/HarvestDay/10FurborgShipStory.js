// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/10FurborgShipStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var FurborgShipStory = globalThis.FurborgShipStory = class FurborgShipStory {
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
    this.HarvestDay.FurborgShip();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FurborgShipStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
