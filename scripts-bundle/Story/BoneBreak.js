// Transpiled by AQMS Roslyn AST Transpiler from Story/BoneBreak.cs
if (typeof Include === "function") Include("CoreStory.js");

var BoneBreak = globalThis.BoneBreak = class BoneBreak {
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
    if (Core.isCompletedBefore(5981)) {
      return;
    }
    if ((!Core.HasAchievement(30, "ip6") && !Core.IsMember)) {
      Core.Logger("\u0022BoneBreak\u0022 map requires you to have membership or purchased BoneBreaker Adventure Pack to be able to access it.");
      return;
    }
    if (Core.HasAchievement(30, "ip6")) {
      Core.BuyItem("battleon", 1046, "BoneBreaker Fortress Map");
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(3892)) {
      Core.EnsureAccept(3892);
      Core.HuntMonster("bonebreak", "Bone Leech", "Venomous Leech Fang", 3);
      Core.HuntMonster("bonebreak", "Marsh Treeant", "Dread Tree Branch", 6);
      Core.HuntMonster("bonebreak", "Marsh Thing", "Marsh Weed", 12);
      Core.EnsureComplete(3892);
    }
    this.Story.KillQuest(3893, "bonebreak", "Undead Berserker");
    this.Story.MapItemQuest(3894, "bonebreak", 2990, 13);
    this.Story.KillQuest(3894, "bonebreak", "Kidnapped Prisoner");
    if (!this.Story.QuestProgression(3895)) {
      Core.EnsureAccept(3895);
      Core.HuntMonster("bonebreak", "Unbroken Minion", "Unbroken Minion Defeated", 10);
      Core.HuntMonster("bonebreak", "Undead Berserker", "Berserker Warrior Defeated", 10);
      Core.HuntMonster("bonebreak", "Bone Leech", "Bone Leech Defeated", 5);
      Core.EnsureComplete(3895);
    }
    this.Story.KillQuest(3896, "bonebreak", "Undead Berserker");
    this.Story.KillQuest(3897, "bonebreak", "Bonebreaker");
    this.Story.MapItemQuest(5977, "bonebreak", 5418);
    if (!this.Story.QuestProgression(5978)) {
      Core.EnsureAccept(5978);
      Core.HuntMonster("bonebreak", "Undead Berserker", "Rotten Flesh", 7);
      Core.HuntMonster("bonebreak", "Bone Leech", "Old Bone", 7);
      Core.EnsureComplete(5978);
    }
    this.Story.KillQuest(5979, "bonebreak", "Marsh Thing");
    this.Story.KillQuest(5980, "bonebreak", "Kidnapped Prisoner");
    this.Story.KillQuest(5981, "bonebreak", "Killek BoneBreaker");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BoneBreak();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
