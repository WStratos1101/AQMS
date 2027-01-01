// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MidnightWarStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var MidnightWar = globalThis.MidnightWar = class MidnightWar {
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
    if ((Core.isCompletedBefore(5417) || !Core.isSeasonalMapActive("midnightwar"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(5388, "midnightcrown", "Spike the Swabbie");
    this.Story.MapItemQuest(5389, "midnightcrown", [4746, 4747], 4);
    if (!this.Story.QuestProgression(5390)) {
      Core.EnsureAccept(5390);
      Core.GetMapItem(4748, 5, "midnightcrown");
      Core.HuntMonster("midnightcrown", "Scoundrel", "Gunpowder", 5);
      Core.EnsureComplete(5390);
    }
    this.Story.KillQuest(5391, "midnightcrown", "Island Boar");
    this.Story.MapItemQuest(5392, "midnightcrown", 4749, 4);
    this.Story.MapItemQuest(5392, "midnightcrown", [4750, 4751]);
    this.Story.MapItemQuest(5393, "midnightcrown", 4752);
    if (!this.Story.QuestProgression(5394)) {
      Core.EnsureAccept(5394);
      Core.GetMapItem(4753, 1, "midnightcrown");
      Core.HuntMonster("midnightcrown", "Scoundrel", "Stolen Silver", 9);
      Core.EnsureComplete(5394);
    }
    this.Story.KillQuest(5395, "midnightcrown", "Island Boar");
    this.Story.MapItemQuest(5396, "midnightcrown", 4754, 5);
    this.Story.KillQuest(5397, "midnightcrown", "Rapscallion");
    this.Story.MapItemQuest(5398, "midnightcrown", [4755, 4756], 4);
    this.Story.MapItemQuest(5399, "midnightcrown", 4757, 6);
    this.Story.KillQuest(5402, "midnightwar", "Black Veil Pirate");
    this.Story.KillQuest(5417, "midnightwar", "Flintfang");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MidnightWar();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
