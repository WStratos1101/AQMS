// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part1/6MadScientistLab.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var MadScientistsLab = globalThis.MadScientistsLab = class MadScientistsLab {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DW.MadScientistsLab();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MadScientistsLab();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
