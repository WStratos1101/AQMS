// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/GoldenLaurel.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/GoldenArena.js");

var GoldenLaurel = globalThis.GoldenLaurel = class GoldenLaurel {
  constructor() {
    this.badge = "Golden Laurel";
    this.Bot = Bot;
    this.Core = Core;
  }
  get GA() { return __singleton("GoldenArena"); }
  set GA(_v) {}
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
    Core.Logger(`Doing Golden Arena story for ${this.badge} badge`);
    this.GA.StoryLine();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoldenLaurel();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
