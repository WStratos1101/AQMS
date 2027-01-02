// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/UltraCarnax.cs
if (typeof Include === "function") Include("CoreStory.js");

var UltraCarnaxBadge = globalThis.UltraCarnaxBadge = class UltraCarnaxBadge {
  constructor() {
    this.badge = "Ultra-Carnax";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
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
    if (!Core.IsMember) {
      Core.Logger("You are not a member!");
      return;
    }
    Core.Logger(`Doing UltraCarnax story for ${this.badge} badge`);
    this.Story.KillQuest(2388, "ultracarnax", "Ultra-Carnax");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraCarnaxBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
