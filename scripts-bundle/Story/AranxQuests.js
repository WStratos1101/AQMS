// Transpiled by AQMS Roslyn AST Transpiler from Story/AranxQuests.cs
if (typeof Include === "function") Include("CoreStory.js");

var AranxQuests = globalThis.AranxQuests = class AranxQuests {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(6508)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6496, "pocketdimension", "Nothing");
    this.Story.MapItemQuest(6497, "pocketdimension", 5988, 3);
    if (!this.Story.QuestProgression(6498)) {
      Core.EnsureAccept(6498);
      Core.GetMapItem(5989, 1, "icedimension");
      Core.HuntMonster("icedimension", "Ice Spitter", "Enemies Defeated", 10);
      Core.EnsureComplete(6498);
    }
    if (!this.Story.QuestProgression(6499)) {
      Core.EnsureAccept(6499);
      Core.GetMapItem(5990, 5, "icedimension");
      Core.HuntMonster("icedimension", "Ice Elemental", "Frigid Resonance", 5);
      Core.EnsureComplete(6499);
    }
    if (!this.Story.QuestProgression(6500)) {
      Core.EnsureAccept(6500);
      Core.GetMapItem(5991, 1, "sanddimension");
      Core.HuntMonster("sanddimension", "Lotus Spider", "Enemies Defeated", 10);
      Core.EnsureComplete(6500);
    }
    if (!this.Story.QuestProgression(6501)) {
      Core.EnsureAccept(6501);
      Core.GetMapItem(5992, 5, "sanddimension");
      Core.HuntMonster("sanddimension", "Lotus Spider", "Arid Resonance", 5);
      Core.EnsureComplete(6501);
    }
    if (!this.Story.QuestProgression(6502)) {
      Core.EnsureAccept(6502);
      Core.GetMapItem(5993, 1, "darkdimension");
      Core.HuntMonster("darkdimension", "Void Phoenix", "Enemies Defeated", 10);
      Core.EnsureComplete(6502);
    }
    if (!this.Story.QuestProgression(6503)) {
      Core.EnsureAccept(6503);
      Core.GetMapItem(5994, 5, "darkdimension");
      Core.HuntMonster("darkdimension", "Void Phoenix", "Dark Resonance", 5);
      Core.EnsureComplete(6503);
    }
    this.Story.MapItemQuest(6504, "ivoliss", 5995);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6505, "ivoliss", "ivoliss");
    this.Story.MapItemQuest(6506, "ivoliss", 5996);
    this.Story.MapItemQuest(6506, "ivoliss", 5998);
    this.Story.MapItemQuest(6507, "ivoliss", 5997);
    this.Story.KillQuest(6508, "ivoliss", "Arthelyn");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AranxQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
