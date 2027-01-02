// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/Love.cs
if (typeof Include === "function") Include("CoreStory.js");

var Love = globalThis.Love = class Love {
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
    if (Core.isCompletedBefore(513)) {
      return;
    }
    if (!Core.isSeasonalMapActive("love")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(506, "love", "Mood Slime");
    this.Story.KillQuest(507, "love", "Love Shrub");
    this.Story.KillQuest(508, "love", "Huggy-Bear");
    this.Story.KillQuest(509, "love", "Kewpid");
    this.Story.KillQuest(510, "citadel", "Inquisitor Guard");
    Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
    this.Story.KillQuest(511, "mobius", "Slugfit");
    this.Story.KillQuest(512, "lair", "Red Dragon");
    this.Story.MapItemQuest(513, "love", 98);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Love();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
