// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/Ravenscar.cs
if (typeof Include === "function") Include("CoreStory.js");

var Ravenscar = globalThis.Ravenscar = class Ravenscar {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(2907)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(2901, "ravenscar", 1767);
    if (!this.Story.QuestProgression(2902)) {
      Core.EnsureAccept(2902);
      Core.HuntMonster("ravenscar", "Restless Undead", "Crumpled Book Page", 1);
      Core.HuntMonster("ravenscar", "Restless Undead", "Undead Slain", 6);
      Core.EnsureComplete(2902);
    }
    this.Story.MapItemQuest(2903, "ravenscar", 1768);
    this.Story.KillQuest(2904, "ravenscar", "Restless Undead");
    this.Story.KillQuest(2905, "ravenscar", "Undead Soldier");
    this.Story.KillQuest(2906, "ravenscar", "Shadowman");
    this.Story.MapItemQuest(2907, "ravenscar", 1769);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Ravenscar();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
