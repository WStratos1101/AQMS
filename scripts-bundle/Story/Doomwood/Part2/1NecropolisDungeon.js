// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part2/1NecropolisDungeon.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var NecropolisDungeon = globalThis.NecropolisDungeon = class NecropolisDungeon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DW.NecropolisDungeon();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NecropolisDungeon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
