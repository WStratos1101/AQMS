// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/2DoomwoodPaladinsTrial.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQoM.js");

var CompletePaladinsTrial = globalThis.CompletePaladinsTrial = class CompletePaladinsTrial {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get QOM() { return __singleton("CoreQOM"); }
  set QOM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.QOM.DoomwoodPaladinsTrial();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CompletePaladinsTrial();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
