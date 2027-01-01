// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part3/3TechDungeon.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var TechDungeon = globalThis.TechDungeon = class TechDungeon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DW.TechDungeon();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TechDungeon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
