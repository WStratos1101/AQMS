// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/BrightoakREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/BrightOak.js");

var BrightoakREP = globalThis.BrightoakREP = class BrightoakREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get BrightOak() { return __singleton("BrightOak"); }
  set BrightOak(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoRep();
    Core.SetOptions(false);
  }
  DoRep() {
    this.BrightOak.doall(true);
    this.Farm.BrightoakREP();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BrightoakREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
