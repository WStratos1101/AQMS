// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/Pal9001.cs
if (typeof Include === "function") Include("CoreStory.js");

var Pal9001 = globalThis.Pal9001 = class Pal9001 {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(2907)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(2902)) {
      Core.EnsureAccept(2902);
      Core.HuntMonster("ravenscar", "Restless Undead", "Crumpled Book Page", 1);
      Core.HuntMonster("ravenscar", "Restless Undead", "Undead Slain", 6);
      Core.EnsureComplete(2902);
    }
    if (!this.Story.QuestProgression(2903)) {
      Core.EnsureAccept(2903);
      Core.GetMapItem(1768, 1, "ravenscar");
      Core.EnsureComplete(2903);
    }
    if (!this.Story.QuestProgression(2904)) {
      Core.EnsureAccept(2904);
      Core.HuntMonster("ravenscar", "Restless Undead", "Photo Found", 1);
      Core.EnsureComplete(2904);
    }
    if (!this.Story.QuestProgression(2905)) {
      Core.EnsureAccept(2905);
      Core.HuntMonster("ravenscar", "Undead Soldier", "Undead Slain", 3);
      Core.EnsureComplete(2905);
    }
    if (!this.Story.QuestProgression(2906)) {
      Core.EnsureAccept(2906);
      Core.HuntMonster("ravenscar", "Shadowman", "Gate Key", 1);
      Core.EnsureComplete(2906);
    }
    if (!this.Story.QuestProgression(2907)) {
      Core.EnsureAccept(2907);
      Core.GetMapItem(1769, 1, "ravenscar");
      Core.EnsureComplete(2907);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Pal9001();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
