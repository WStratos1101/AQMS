// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part2/2NecropolisCavern.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var NecropolisCavern = globalThis.NecropolisCavern = class NecropolisCavern {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DW.NecropolisCavern();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NecropolisCavern();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
