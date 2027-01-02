// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/GoodREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Manor.js");
if (typeof Include === "function") Include("Story/PoisonForest.js");

var GoodREP = globalThis.GoodREP = class GoodREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get PForest() { return __singleton("PoisonForest"); }
  set PForest(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    Core.Logger("Running PoisonForest storyline to be able to do the better rep method.");
    this.PForest.StoryLine();
    this.Farm.GoodREP();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoodREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
