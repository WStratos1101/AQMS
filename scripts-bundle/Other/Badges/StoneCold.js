// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/StoneCold.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var StoneCold = globalThis.StoneCold = class StoneCold {
  constructor() {
    this.badge = "Stone Cold";
    this.Bot = Bot;
    this.Core = Core;
  }
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Doing Temple story for ${this.badge} badge`);
    this.DW.TempleOfTheLight();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new StoneCold();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
