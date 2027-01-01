// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenReign.cs
if (typeof Include === "function") Include("CoreStory.js");

var QueenReign = globalThis.QueenReign = class QueenReign {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.FourthHeroOfBalance();
    this.EleventhHeroOfBalance();
    this.ThirdAndTwelfthHeroOfBalance();
    this.TenthHeroOfBalance();
  }
  FourthHeroOfBalance() {
    if (Core.isCompletedBefore(8308)) {
      return;
    }
    this.Story.KillQuest(8302, "queenreign", "Samurai Nopperabo");
    this.Story.KillQuest(8303, "queenreign", "Shadow Samurai");
    if (!this.Story.QuestProgression(8304)) {
      Core.EnsureAccept(8304);
      Core.HuntMonster("queenreign", "Samurai Nopperabo", "Yokai Energy", 3);
      Core.HuntMonster("queenreign", "Shadow Samurai", "Shadow Energy", 3);
      this.Story.MapItemQuest(8304, "queenreign", 9120);
    }
    this.Story.KillQuest(8305, "queenreign", "Tsukumo-Gami");
    this.Story.KillQuest(8306, "queenreign", "Jaaku\u0027s Shadow");
    this.Story.KillQuest(8307, "queenreign", "Jaaku\u0027s Shadow");
    this.Story.KillQuest(8308, "queenreign", "Jaaku");
  }
  EleventhHeroOfBalance() {
    if (Core.isCompletedBefore(8314)) {
      return;
    }
    this.Story.KillQuest(8309, "queenreign", "Plague Spreader");
    this.Story.MapItemQuest(8310, "queenreign", 9121, 4);
    this.Story.KillQuest(8311, "queenreign", "Plaguemoss");
    if (!this.Story.QuestProgression(8312)) {
      Core.EnsureAccept(8312);
      Core.GetMapItem(9122, 4, "queenreign");
      Core.HuntMonster("queenreign", "Plague Spreader", "Cure Tested", 4);
      Core.EnsureComplete(8312);
    }
    this.Story.KillQuest(8313, "queenreign", "Plague Spreader");
    this.Story.KillQuest(8314, "queenreign", "Extriki");
  }
  ThirdAndTwelfthHeroOfBalance() {
    if (Core.isCompletedBefore(8319)) {
      return;
    }
    this.Story.KillQuest(8315, "queenreign", "Calcified Amethite");
    this.Story.MapItemQuest(8316, "queenreign", 9123, 4);
    this.Story.KillQuest(8317, "queenreign", "Calcified Wyrm");
    if (!this.Story.QuestProgression(8318)) {
      Core.EnsureAccept(8318);
      Core.GetMapItem(9124, 1, "queenreign");
      Core.HuntMonster("queenreign", "Calcified Remains", "Calcified Remains Defeated", 6);
      Core.EnsureComplete(8318);
    }
    this.Story.KillQuest(8319, "queenreign", "Grou\u0027luu");
  }
  TenthHeroOfBalance() {
    if (Core.isCompletedBefore(8325)) {
      return;
    }
    this.Story.KillQuest(8320, "queenreign", "Water Goblin");
    this.Story.KillQuest(8321, "queenreign", "Sa-Laatan Spawn");
    this.Story.KillQuest(8322, "queenreign", "Sa-Laatan Spawn");
    this.Story.MapItemQuest(8323, "queenreign", 9125, 5);
    this.Story.KillQuest(8324, "queenreign", "Water Goblin");
    this.Story.KillQuest(8325, "queenreign", "Sa-Laatan");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new QueenReign();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
