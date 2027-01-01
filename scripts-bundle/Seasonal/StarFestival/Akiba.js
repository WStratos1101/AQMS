// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StarFestival/Akiba.cs
if (typeof Include === "function") Include("CoreStory.js");

var Akiba = globalThis.Akiba = class Akiba {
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
    if ((Core.isCompletedBefore(6442) || !Core.isSeasonalMapActive("akiba"))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6432)) {
      Core.EnsureAccept(6432);
      Core.HuntMonsterMapID("junkyard", 1, "Red Paper", 3, false);
      Core.HuntMonsterMapID("junkyard", 2, "Yellow Paper", 3, false);
      Core.HuntMonsterMapID("junkyard", 3, "Blue Paper", 3, false);
      Core.HuntMonsterMapID("junkyard", 4, "White Paper", 3, false);
      Core.HuntMonsterMapID("junkyard", 5, "Black Paper", 3, false);
      Core.HuntMonsterMapID("junkyard", 6, "Green Paper", 3, false);
      Core.HuntMonster("junkyard", "Onibaba", "Dark String", 5, false);
      Core.EnsureComplete(6432);
    }
    if (!this.Story.QuestProgression(6433)) {
      Core.EnsureAccept(6433);
      Core.GetMapItem(5946, 7, "bamboo");
      Core.HuntMonster("bamboo", "Bamboo Wisp", "Wisp Light", 5);
      Core.EnsureComplete(6433);
    }
    this.Story.KillQuest(6434, "yokaigrave", "Ninja Nopperabo");
    this.Story.MapItemQuest(6435, "akiba", 5951, 8);
    this.Story.MapItemQuest(6435, "akiba", 5952, 5);
    this.Story.MapItemQuest(6435, "akiba", 5953, 7);
    this.Story.MapItemQuest(6435, "akiba", 5954, 3);
    this.Story.MapItemQuest(6435, "akiba", 5955, 2);
    this.Story.MapItemQuest(6436, "dragonrune", 5947);
    this.Story.KillQuest(6437, "beleensdream", "Bluddron the Betrayer");
    if (!this.Story.QuestProgression(6438)) {
      Core.EnsureAccept(6438);
      Core.KillMonster("wanders", "r2", "Left", "Kalestri Worshiper", "The Third Wish");
      Core.EnsureComplete(6438);
    }
    this.Story.KillQuest(6439, "cleric", "Chaos Dragon");
    this.Story.KillQuest(6440, "skytower", "Moonstone");
    this.Story.MapItemQuest(6441, "librarium", 5948);
    this.Story.KillQuest(6442, "lair", "Red Dragon");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Akiba();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
