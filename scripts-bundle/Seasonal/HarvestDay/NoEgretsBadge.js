// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/NoEgretsBadge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var NoEgrets = globalThis.NoEgrets = class NoEgrets {
  constructor() {
    this.badge = "No Egrets";
    this.Bot = Bot;
    this.Core = Core;
  }
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    if (!Core.isSeasonalMapActive("birdswithharms")) {
      Core.Logger(`Can't get ${this.badge} badge at this moment, because this is a seasonal badge (Harvest Day Event)`);
      return;
    }
    Core.Logger(`Doing Birds With Harm story for ${this.badge} badge`);
    this.HarvestDay.BirdsWithHarms();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NoEgrets();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
