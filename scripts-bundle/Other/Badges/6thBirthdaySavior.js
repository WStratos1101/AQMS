// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/6thBirthdaySavior.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Artixpointe.js");

var BirthdaySavior = globalThis.BirthdaySavior = class BirthdaySavior {
  constructor() {
    this.badge = "6th Birthday Savior";
    this.Bot = Bot;
    this.Core = Core;
  }
  get AP() { return __singleton("Artixpointe"); }
  set AP(_v) {}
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
    Core.Logger(`Doing Artixpointe story for ${this.badge} badge`);
    this.AP.OmniArtifact();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BirthdaySavior();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
