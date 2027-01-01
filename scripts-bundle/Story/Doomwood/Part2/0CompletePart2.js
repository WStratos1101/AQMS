// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part2/0CompletePart2.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var DoomwoodPart2 = globalThis.DoomwoodPart2 = class DoomwoodPart2 {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DW.DoomwoodPart2();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomwoodPart2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
