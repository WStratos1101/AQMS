// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/BurningBeach.cs
if (typeof Include === "function") Include("CoreStory.js");

var BurningBeachStory = globalThis.BurningBeachStory = class BurningBeachStory {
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
    if (!Core.isSeasonalMapActive("burningbeach")) {
      return;
    }
    if (Core.isCompletedBefore(7577)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7573)) {
      Core.EnsureAccept(7573);
      Core.HuntMonster("burningbeach", "Shark", "Shark Skin", 5);
      Core.HuntMonster("burningbeach", "Water Goblin", "Water Goblin Liver", 3);
      Core.EnsureComplete(7573);
    }
    this.Story.KillQuest(7574, "burningbeach", "Lavazard");
    this.Story.KillQuest(7575, "lavarun", "Phedra");
    this.Story.KillQuest(7576, "burningbeach", "Lava Guardian");
    this.Story.KillQuest(7577, "burningbeach", "Maladrite");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BurningBeachStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
