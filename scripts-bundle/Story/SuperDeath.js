// Transpiled by AQMS Roslyn AST Transpiler from Story/SuperDeath.cs
if (typeof Include === "function") Include("CoreStory.js");

var SuperDeath = globalThis.SuperDeath = class SuperDeath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(8032)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8015, "SuperDeath", "Shadow Cave Yeti");
    if (!this.Story.QuestProgression(8016)) {
      Core.EnsureAccept(8016);
      Core.GetMapItem(8330, 1, "SuperDeath");
      Core.HuntMonster("superdeath", "Shadow Cave Yeti", "HeroSmash Essences", 4);
      Core.HuntMonster("superdeath", "Shadow Lava Crab", "Volcano Essences", 2);
      Core.HuntMonster("superdeath", "Shadow Collector", "Mall Essence", 1);
      Core.HuntMonster("superdeath", "Shadow Cave Yeti", "Ingiru Essence", 1);
      Core.EnsureComplete(8016);
    }
    this.Story.KillQuest(8017, "SuperDeath", "Igneous Lava Crab");
    this.Story.KillQuest(8018, "SuperDeath", "Cinder Bender");
    this.Story.KillQuest(8019, "SuperDeath", "Hottica");
    this.Story.KillQuest(8020, "SuperDeath", "Slime Collector");
    this.Story.KillQuest(8021, "SuperDeath", "Slime Lord");
    this.Story.KillQuest(8022, "SuperDeath", "Electina");
    this.Story.KillQuest(8023, "SuperDeath", "Rider");
    this.Story.KillQuest(8024, "SuperDeath", "Blaster Master");
    this.Story.KillQuest(8025, "SuperDeath", "General Smash");
    this.Story.KillQuest(8026, "SuperDeath", "Cave Yeti");
    this.Story.KillQuest(8027, "SuperDeath", "Khali May");
    this.Story.KillQuest(8028, "SuperDeath", "Charries");
    this.Story.KillQuest(8029, "SuperDeath", "Shadow Cave Bandit");
    if (!this.Story.QuestProgression(8030)) {
      Core.EnsureAccept(8030);
      Core.HuntMonster("superdeath", "Shadow Goo Pup", "Key Fragment #4", 1);
      Core.HuntMonster("superdeath", "Shadow Mutant", "Key Fragment #1", 1);
      Core.HuntMonster("superdeath", "Shadow Scorpion", "Key Fragment #2", 1);
      Core.HuntMonster("superdeath", "Shadow Cave Bandit", "Key Fragment #3", 1);
      Core.EnsureComplete(8030);
    }
    if (!this.Story.QuestProgression(8031)) {
      Core.EnsureAccept(8031);
      Core.HuntMonster("superdeath", "Hottica", "Hottica Key Charge", 1);
      Core.HuntMonster("superdeath", "Electina", "Electina Key Charge", 1);
      Core.HuntMonster("superdeath", "General Smash", "General Smash Key Charge", 1);
      Core.HuntMonster("superdeath", "Charries", "Charries Key Charge", 1);
      Core.EnsureComplete(8031);
    }
    this.Story.KillQuest(8032, "SuperDeath", "Super Death");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SuperDeath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
