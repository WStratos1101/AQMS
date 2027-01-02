// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/HeartOfTheSeaStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var HeartOfTheSeaStory = globalThis.HeartOfTheSeaStory = class HeartOfTheSeaStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HeartOfTheSea();
    Core.SetOptions(false);
  }
  HeartOfTheSea() {
    if (!Core.isSeasonalMapActive("HeartOfTheSea")) {
      return;
    }
    if (Core.isCompletedBefore(6520)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6511, "HeartOfTheSea", "Pufferfish");
    this.Story.KillQuest(6512, "HeartOfTheSea", "Merdraconian");
    if (!this.Story.QuestProgression(6513)) {
      Core.EnsureAccept(6513);
      Core.GetMapItem(5999, 5, "HeartOfTheSea");
      Core.HuntMonster("heartofthesea", "Jellyfish", "Jellyfish Stingers", 8);
      Core.EnsureComplete(6513);
    }
    this.Story.MapItemQuest(6514, "HeartOfTheSea", 6000);
    this.Story.MapItemQuest(6515, "HeartOfTheSea", 6001, 5);
    this.Story.KillQuest(6516, "HeartOfTheSea", "Grislytooth Pirate");
    if (!this.Story.QuestProgression(6517)) {
      Core.EnsureAccept(6517);
      Core.HuntMonster("heartofthesea", "First Mate Blackfang", "First Mate Interrogated", 1);
      Core.HuntMonster("heartofthesea", "Quartermaster Greenfin", "Quartermaster Interrogated", 1);
      Core.HuntMonster("heartofthesea", "Boatswain Rotbelly", "Boatswain Interrogated", 1);
      Core.EnsureComplete(6517);
    }
    if (!this.Story.QuestProgression(6518)) {
      Core.EnsureAccept(6518);
      Core.GetMapItem(6002, 5, "HeartOfTheSea");
      Core.HuntMonster("heartofthesea", "Jellyfish", "BIG Stingers", 5);
      Core.EnsureComplete(6518);
    }
    this.Story.MapItemQuest(6519, "HeartOfTheSea", 6003);
    this.Story.KillQuest(6520, "HeartOfTheSea", "Scurvyfins McKrill");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HeartOfTheSeaStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
