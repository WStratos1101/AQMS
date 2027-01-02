// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part3/5TechFortress.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var TechFortress = globalThis.TechFortress = class TechFortress {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DW.TechFortress();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TechFortress();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
