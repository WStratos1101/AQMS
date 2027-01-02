// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/Magicmeadow.cs
if (typeof Include === "function") Include("CoreStory.js");

var Magicmeadow = globalThis.Magicmeadow = class Magicmeadow {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CompleteStory();
    Core.SetOptions(false);
  }
  CompleteStory() {
    if (Core.isCompletedBefore(9183)) {
      Core.Logger("StoryLine Complet: Magic magicmeadow");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(9176, "magicmeadow", 11466);
    this.Story.MapItemQuest(9177, "magicmeadow", 11467);
    this.Story.MapItemQuest(9178, "magicmeadow", 11468);
    this.Story.MapItemQuest(9179, "magicmeadow", 11469);
    this.Story.MapItemQuest(9180, "magicmeadow", 11470);
    this.Story.MapItemQuest(9181, "magicmeadow", 11471);
    this.Story.MapItemQuest(9182, "magicmeadow", 11472);
    this.Story.MapItemQuest(9183, "magicmeadow", 11473);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Magicmeadow();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
