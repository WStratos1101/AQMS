// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/ThiefofChaos.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/MagicThief.js");

var ThiefofChaosBadge = globalThis.ThiefofChaosBadge = class ThiefofChaosBadge {
  constructor() {
    this.badge = "Thief of Chaos";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get MT() { return __singleton("MagicThief"); }
  set MT(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Doing Magic Thief story for ${this.badge} badge`);
    this.MT.Storyline();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThiefofChaosBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
