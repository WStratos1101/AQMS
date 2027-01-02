// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/BrethwrenREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var BrethwrenREPFarm = globalThis.BrethwrenREPFarm = class BrethwrenREPFarm {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoRep();
    Core.SetOptions(false);
  }
  DoRep() {
    this.HarvestDay.BirdsWithHarms();
    this.Farm.BrethwrenREP();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BrethwrenREPFarm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
