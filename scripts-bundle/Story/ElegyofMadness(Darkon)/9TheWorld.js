// Transpiled by AQMS Roslyn AST Transpiler from Story/ElegyofMadness(Darkon)/9TheWorld.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var CompleteTheWorld = globalThis.CompleteTheWorld = class CompleteTheWorld {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Astravia.TheWorld();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CompleteTheWorld();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
