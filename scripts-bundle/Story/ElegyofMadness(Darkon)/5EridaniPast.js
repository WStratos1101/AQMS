// Transpiled by AQMS Roslyn AST Transpiler from Story/ElegyofMadness(Darkon)/5EridaniPast.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var CompleteEridaniPast = globalThis.CompleteEridaniPast = class CompleteEridaniPast {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Astravia.EridaniPast();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CompleteEridaniPast();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
