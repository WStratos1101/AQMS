// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/DiabolicalREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DiabolicalREP = globalThis.DiabolicalREP = class DiabolicalREP {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoRep();
    Core.SetOptions(false);
  }
  DoRep() {
    this.Story.KillQuest(7875, "timevoid", "Unending Avatar");
    this.Story.KillQuest(7876, "twilightedge", "ChaosWeaver Warrior");
    this.Farm.DiabolicalREP();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DiabolicalREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
