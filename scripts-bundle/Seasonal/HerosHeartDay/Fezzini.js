// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/Fezzini.cs
if (typeof Include === "function") Include("CoreStory.js");

var FezziniStory = globalThis.FezziniStory = class FezziniStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FezziniScript();
    Core.SetOptions(false);
  }
  FezziniScript() {
    if (!Core.isSeasonalMapActive("fezzini")) {
      return;
    }
    if (Core.isCompletedBefore(7389)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7377)) {
      Core.EnsureAccept(7377);
      Core.KillMonster("fezzini", "Enter", "Spawn", "Zombie Dancer", "Zombie Defeated", 10);
      Core.EnsureComplete(7377);
    }
    this.Story.KillQuest(7378, "fezzini", ["Street Rat", "Zombie Goo"]);
    if (!this.Story.QuestProgression(7379)) {
      Core.EnsureAccept(7379);
      Core.KillMonster("fezzini", "Enter", "Spawn", "Zombie Dancer", "A Clue?", 10);
      Core.EnsureComplete(7379);
    }
    this.Story.MapItemQuest(7380, "fezzini", 7100);
    if (!this.Story.QuestProgression(7381)) {
      Core.EnsureAccept(7381);
      Core.KillMonster("fezzini", "Enter", "Spawn", "Zombie Dancer", "Little Bottle", 6);
      Core.EnsureComplete(7381);
    }
    this.Story.KillQuest(7382, "fezzini", ["Zombie Goo", "Street Rat"]);
    this.Story.MapItemQuest(7383, "fezzini", 7101);
    this.Story.MapItemQuest(7384, "fezzini", [7102, 7103, 7104, 7105, 7106]);
    this.Story.KillQuest(7385, "fezzini", "Zombie Dancer");
    this.Story.KillQuest(7386, "fezzini", "Hostile Minion");
    this.Story.MapItemQuest(7387, "fezzini", 7107);
    this.Story.KillQuest(7388, "fezzini", "Monstrous Guard");
    this.Story.KillQuest(7389, "fezzini", "Salvaza");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FezziniStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
