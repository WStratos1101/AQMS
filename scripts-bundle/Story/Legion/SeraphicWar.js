// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/SeraphicWar.cs
if (typeof Include === "function") Include("CoreStory.js");

var SeraphicWar_Story = globalThis.SeraphicWar_Story = class SeraphicWar_Story {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SeraphicWar_Questline();
    Core.SetOptions(false);
  }
  SeraphicWar_Questline() {
    if (Core.isCompletedBefore(6245)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6238)) {
      Core.EnsureAccept(6238);
      Core.HuntMonster("worldsoul", "Dwakel Infiltrator", "Dwakel Defeated", 6);
      Core.HuntMonster("worldsoul", "Dwakel Infiltrator", "Void Cortex", 1);
      Core.HuntMonster("worldsoul", "Dwakel Infiltrator", "Paradox Processor", 1);
      Core.HuntMonster("worldsoul", "Dwakel Infiltrator", "Thermal Vent", 1);
      Core.EnsureComplete(6238);
    }
    this.Story.KillQuest(6239, "worldsoul", "Divine Water Elemental");
    this.Story.KillQuest(6240, "worldsoul", "Divine Fire Elemental");
    if (!this.Story.QuestProgression(6241)) {
      Core.EnsureAccept(6241);
      Core.GetMapItem(5681, 3, "worldsoul");
      Core.HuntMonster("worldsoul", "Skeletal Squatter", "Iron Lightblade", 6);
      Core.EnsureComplete(6241);
    }
    this.Story.KillQuest(6242, "worldsoul", "Radioactive Hydra");
    if (!this.Story.QuestProgression(6243)) {
      Core.EnsureAccept(6243);
      Core.GetMapItem(5680, 1, "worldsoul");
      Core.HuntMonster("worldsoul", "Legion Dreadmarch", "Legion Soldiers Defeated", 20);
      Core.EnsureComplete(6243);
    }
    if (!this.Story.QuestProgression(6244)) {
      Core.EnsureAccept(6244);
      Core.HuntMonster("worldsoul", "Legion Dreadmarch", "Legion Amulets", 3);
      this.Story.MapItemQuest(6244, "worldsoul", 5682);
    }
    this.Story.KillQuest(6245, "worldsoul", "Core Guardian");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SeraphicWar_Story();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
