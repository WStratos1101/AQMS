// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/StoryARC.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");

var StoryArcBadge = globalThis.StoryArcBadge = class StoryArcBadge {
  constructor() {
    this.badge = "Story ARC";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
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
    Core.Logger(`Doing Doomwood Part 1 story for ${this.badge} badge`);
    this.DW.DoomwoodPart1();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new StoryArcBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
