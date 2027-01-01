// Transpiled by AQMS Roslyn AST Transpiler from Story/Marsh2[MEM].cs
if (typeof Include === "function") Include("CoreStory.js");

var Marsh2 = globalThis.Marsh2 = class Marsh2 {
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
    if (!Core.IsMember) {
      Core.Logger("Marsh 2 Storyline Is Member Only. Skipping this Script");
      return;
    }
    if (Core.isCompletedBefore(1481)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1474, "marsh2", 720, 8);
    this.Story.KillQuest(1475, "marsh2", "Undead Berserker");
    if (!this.Story.QuestProgression(1476)) {
      Core.EnsureAccept(1476);
      Core.HuntMonster("marsh2", "Ghoul", "Ghoul Tooth", 10);
      Core.HuntMonster("marsh2", "Marsh Lurker", "Marsh Lurker\u0027s Eye", 12);
      Core.EnsureComplete(1476);
    }
    if (!this.Story.QuestProgression(1477)) {
      Core.EnsureAccept(1477);
      Core.HuntMonster("marsh2", "Lich", "Mossy Bone", 15);
      Core.HuntMonster("marsh2", "Lesser Shadow Serpent", "Shadow Serpent Venom", 1);
      Core.EnsureComplete(1477);
    }
    if (!this.Story.QuestProgression(1478)) {
      Core.EnsureAccept(1478);
      Core.HuntMonster("marsh2", "Thrax Ironhide", "Positive Charge", 1);
      Core.HuntMonster("marsh2", "Lesser Groglurk", "Negative Charge", 1);
      Core.EnsureComplete(1478);
    }
    this.Story.MapItemQuest(1479, "marsh2", 723);
    this.Story.KillQuest(1480, "marsh2", "Marsh Vault Guardian");
    this.Story.MapItemQuest(1481, "marsh2", 721);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Marsh2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
