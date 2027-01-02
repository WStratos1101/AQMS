// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part1/4NecroU.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var NecroU = globalThis.NecroU = class NecroU {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DW.NecroU();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NecroU();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
