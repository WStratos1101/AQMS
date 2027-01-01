// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/EternalREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var EternalREP = globalThis.EternalREP = class EternalREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoRep();
    Core.SetOptions(false);
  }
  DoRep() {
    this.TOD.FourthDimensionalPyramid();
    this.Farm.EternalREP();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EternalREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
