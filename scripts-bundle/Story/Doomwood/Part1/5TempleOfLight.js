// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/Part1/5TempleOfLight.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var TempleOfTheLight = globalThis.TempleOfTheLight = class TempleOfTheLight {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DW.TempleOfTheLight();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TempleOfTheLight();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
