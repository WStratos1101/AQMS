// Transpiled by AQMS Roslyn AST Transpiler from Story/Extinction.cs
if (typeof Include === "function") Include("CoreStory.js");

var Extinction = globalThis.Extinction = class Extinction {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(3864)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(3855)) {
      Core.EnsureAccept(3855);
      Core.GetMapItem(2956, 5, "extinction");
      Core.HuntMonster("extinction", "Control Panel", "Control Panel Destroyed", 5);
      Core.EnsureComplete(3855);
    }
    this.Story.KillQuest(3856, "extinction", "Cyworg");
    if (!this.Story.QuestProgression(3857)) {
      Core.EnsureAccept(3857);
      Core.HuntMonster("extinction", "Pink Slime", "Pink Slime Slain", 5);
      Core.HuntMonster("extinction", "Gelatinous Slime", "Gelatinous Slime Slain", 5);
      Core.EnsureComplete(3857);
    }
    this.Story.MapItemQuest(3858, "extinction", 2957, 5);
    this.Story.KillQuest(3859, "extinction", "Slimed Drone");
    this.Story.KillQuest(3860, "extinction", "Freezer Drone");
    this.Story.MapItemQuest(3861, "extinction", 2958, 5);
    this.Story.KillQuest(3862, "extinction", "Lard");
    this.Story.KillQuest(3863, "extinction", "Freezer Drone");
    this.Story.KillQuest(3864, "extinction", "SN.O.W.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Extinction();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
