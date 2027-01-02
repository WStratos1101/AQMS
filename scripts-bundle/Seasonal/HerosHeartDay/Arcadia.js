// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/Arcadia.cs
if (typeof Include === "function") Include("CoreStory.js");

var Arcadia = globalThis.Arcadia = class Arcadia {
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
    if (Core.isCompletedBefore(8520)) {
      return;
    }
    if (!Core.isSeasonalMapActive("Arcadia")) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(8507, "Arcadia", "Spirit Butterfly");
    this.Story.MapItemQuest(8508, "Arcadia", 9625);
    this.Story.MapItemQuest(8509, "Arcadia", 9626);
    this.Story.KillQuest(8509, "Arcadia", "Shadowfall Warrior");
    this.Story.MapItemQuest(8510, "Arcadia", 9630);
    this.Story.KillQuest(8510, "Arcadia", "Spirit Butterfly");
    this.Story.MapItemQuest(8511, "Arcadia", 9631);
    this.Story.KillQuest(8511, "Arcadia", "Spirit Butterfly");
    this.Story.MapItemQuest(8512, "Arcadia", 9632, 4);
    this.Story.MapItemQuest(8513, "Arcadia", 9627);
    this.Story.KillQuest(8513, "Arcadia", "Phantasm");
    this.Story.MapItemQuest(8514, "Arcadia", 9633, 4);
    this.Story.KillQuest(8514, "Arcadia", "Spirit Butterfly");
    this.Story.MapItemQuest(8515, "Arcadia", 9634);
    this.Story.KillQuest(8515, "Arcadia", "Phantasm");
    this.Story.MapItemQuest(8516, "Arcadia", 9635, 3);
    this.Story.KillQuest(8516, "Arcadia", "Lightguard Wraith");
    this.Story.MapItemQuest(8517, "Arcadia", 9628);
    this.Story.MapItemQuest(8518, "Arcadia", 9636);
    this.Story.KillQuest(8518, "Arcadia", "Lightguard Wraith");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8519, "Arcadia", "Agape");
    if (!this.Story.QuestProgression(8520)) {
      Core.EnsureAccept(8520);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("arcadia", "Agape", "Agape Petal", 1);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("arcadia", "Spirit Butterfly", "Paper Butterfly Wings", 8);
      Core.HuntMonster("arcadia", "Lightguard Wraith", "Armor Paint Residue", 8);
      Core.EnsureComplete(8520);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Arcadia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
