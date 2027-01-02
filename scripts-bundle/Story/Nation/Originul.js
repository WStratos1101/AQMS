// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/Originul.cs
if (typeof Include === "function") Include("CoreStory.js");

var Originul_Story = globalThis.Originul_Story = class Originul_Story {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Originul_Questline();
    Core.SetOptions(false);
  }
  Originul_Questline() {
    if (Core.isCompletedBefore(7889)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7881, "Originul", "Inquisitor Guard");
    this.Story.KillQuest(7882, "Originul", "Inquisitor Captain");
    this.Story.KillQuest(7883, "Originul", "Grand Inquisitor");
    if (!this.Story.QuestProgression(7884)) {
      Core.EnsureAccept(7884);
      Core.HuntMonster("originul", "Inquisitor Guard", "Guard Bone Dust", 5);
      Core.HuntMonster("originul", "Inquisitor Captain", "Captain Bone Dust", 4);
      Core.HuntMonster("originul", "Grand Inquisitor", "Grand Inquisitor Bone Dust", 1);
      Core.EnsureComplete(7884);
    }
    this.Story.KillQuest(7885, "Originul", "Bloodfiend");
    this.Story.KillQuest(7886, "Originul", "Bloodfiend");
    if (!this.Story.QuestProgression(7887)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(7887);
      Core.KillMonster("Originul", "r7", "left", "Dreadfiend", "Dreadfiend Executed", 5);
      Core.EnsureComplete(7887);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7888, "Originul", "Fiend Champion");
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(7889)) {
      Core.EnsureAccept(7889);
      Core.KillMonster("Originul", "r10", "Top", "Bloodfiend", "Mutineer Crushed", 25);
      Core.EnsureComplete(7889);
    }
    Core.Logger("Questline completed.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Originul_Story();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
