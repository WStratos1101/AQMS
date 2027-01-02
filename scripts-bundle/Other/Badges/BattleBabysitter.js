// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/BattleBabysitter.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var BattleBabysitter = globalThis.BattleBabysitter = class BattleBabysitter {
  constructor() {
    this.badge = "Battle Babysitter";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Doomwood() { return __singleton("CoreDoomwood"); }
  set Doomwood(_v) {}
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
    Core.Logger(`Doing Doomwood story for ${this.badge} badge`);
    this.Doomwood.DoomwoodPart3();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BattleBabysitter();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
