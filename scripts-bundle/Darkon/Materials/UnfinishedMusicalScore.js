// Transpiled by AQMS Roslyn AST Transpiler from Darkon/Materials/UnfinishedMusicalScore.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var UnfinishedMusicalScore = globalThis.UnfinishedMusicalScore = class UnfinishedMusicalScore {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Darkon.UnfinishedMusicalScore();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnfinishedMusicalScore();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
