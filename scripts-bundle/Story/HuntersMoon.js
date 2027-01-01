// Transpiled by AQMS Roslyn AST Transpiler from Story/HuntersMoon.cs
if (typeof Include === "function") Include("CoreStory.js");

var HuntersMoon = globalThis.HuntersMoon = class HuntersMoon {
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
    if (Core.isCompletedBefore(6810)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6699, "marchosiasfight", "Marchosias");
    this.Story.KillQuest(6700, "huntersmoon", "Dark Fire");
    this.Story.KillQuest(6701, "huntersmoon", "Eclipsed One");
    this.Story.MapItemQuest(6702, "huntersmoon", 6195);
    this.Story.MapItemQuest(6703, "huntersmoon", 6194, 6);
    this.Story.KillQuest(6704, "huntersmoon", "Blood Moon Hooligan");
    this.Story.KillQuest(6705, "huntersmoon", "Dark Fire");
    this.Story.KillQuest(6706, "huntersmoon", "Eclipsed One");
    if (!this.Story.QuestProgression(6707)) {
      Core.EnsureComplete(6707);
      Core.KillMonster("huntersmoon", "r6", "Left", "Marchosias Acolyte", "Skull of Voland");
      Core.EnsureComplete(6707);
    }
    this.Story.MapItemQuest(6708, "huntersmoon", 6193);
    this.Story.MapItemQuest(6709, "huntersmoon", 6192, 10);
    this.Story.KillQuest(6710, "huntersmoon", "Eclipsed One");
    this.Story.MapItemQuest(6711, "huntersmoon", 6191);
    this.Story.KillQuest(6712, "huntersmoon", "Spirit of Voland");
    this.Story.KillQuest(6799, "mooncursedlair", "Shard of Moonlight");
    this.Story.KillQuest(6800, "mooncursedlair", "Eclipsed One");
    this.Story.KillQuest(6801, "mooncursedlair", "Tainted Grizzly");
    this.Story.MapItemQuest(6802, "mooncursedlair", 6325);
    this.Story.KillQuest(6803, "mooncursedlair", "Corrupted Bear");
    this.Story.KillQuest(6804, "mooncursedlair", "Corrupted Sludge");
    this.Story.MapItemQuest(6805, "mooncursedlair", 6326);
    this.Story.KillQuest(6806, "mooncursedlair", "Eclipsed One");
    this.Story.KillQuest(6807, "mooncursedlair", "Blood Moon Minion");
    this.Story.KillQuest(6808, "mooncursedlair", "Matted Yuck");
    this.Story.MapItemQuest(6809, "mooncursedlair", 6327);
    this.Story.KillQuest(6810, "mooncursedlair", "Marchosias");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HuntersMoon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
