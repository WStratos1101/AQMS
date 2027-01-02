// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part1/0CompletePart1.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var DoomwoodPart1 = globalThis.DoomwoodPart1 = class DoomwoodPart1 {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DW.DoomwoodPart1();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomwoodPart1();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
