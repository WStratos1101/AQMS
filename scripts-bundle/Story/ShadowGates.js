// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowGates.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var ShadowGates = globalThis.ShadowGates = class ShadowGates {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Loc() { return __singleton("Core13LoC"); }
  set Loc(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    this.Loc.Prologue();
    if (Core.isCompletedBefore(3292)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3285, "ShadowGates", "Chaorrupted Rogue");
    this.Story.KillQuest(3286, "ShadowGates", "Chaorrupted Mage");
    this.Story.KillQuest(3287, "ShadowGates", "Chaos Warrior");
    this.Story.KillQuest(3288, "ShadowGates", "Chaorrupted Rogue");
    this.Story.MapItemQuest(3289, "ShadowGates", 2327);
    this.Story.KillQuest(3290, "ShadowGates", "Chaorrupted Mage");
    this.Story.MapItemQuest(3291, "ShadowGates", 2328);
    this.Story.KillQuest(3292, "ShadowGates", "Chaorruption");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowGates();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
