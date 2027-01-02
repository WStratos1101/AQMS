// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Carnaval/DanceGuru.cs
if (typeof Include === "function") Include("CoreStory.js");

var DanceGuru = globalThis.DanceGuru = class DanceGuru {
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
    if ((Core.isCompletedBefore(7956) || !Core.isSeasonalMapActive("danceguru"))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7943)) {
      Core.EnsureAccept(7943);
      Core.HuntMonster("danceguru", "Palm Treeant", "Coconut Water", 8);
      Core.HuntMonster("danceguru", "Palm Treeant", "Coconut Shavings", 8);
      Core.EnsureComplete(7943);
    }
    if (!this.Story.QuestProgression(7944)) {
      Core.EnsureAccept(7944);
      Core.GetMapItem(8177, 5, "danceguru");
      Core.HuntMonster("danceguru", "Crow", "Beads", 7);
      Core.EnsureComplete(7944);
    }
    this.Story.KillQuest(7945, "danceguru", "Crow");
    this.Story.KillQuest(7946, "danceguru", "Crow");
    this.Story.MapItemQuest(7947, "danceguru", 8178);
    this.Story.MapItemQuest(7948, "danceguru", 8179);
    this.Story.KillQuest(7949, "danceguru", "Sewer Shroom");
    this.Story.KillQuest(7950, "danceguru", "Voodoo Doll");
    this.Story.KillQuest(7951, "danceguru", "Sewer Rat");
    this.Story.KillQuest(7952, "danceguru", "Sewer Rat");
    this.Story.MapItemQuest(7953, "danceguru", 8180, 6);
    this.Story.KillQuest(7954, "danceguru", "Skele-Tones");
    this.Story.KillQuest(7955, "danceguru", "Carnaval Harpy");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7956, "danceguru", "Bicho Papao");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DanceGuru();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
