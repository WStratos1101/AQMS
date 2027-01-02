// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/0CompleteDoomwood.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var CompleteDoomwood = globalThis.CompleteDoomwood = class CompleteDoomwood {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DW.CompleteDoomwood();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CompleteDoomwood();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
