// Transpiled by AQMS Roslyn AST Transpiler from Story/IcePlane.cs
if (typeof Include === "function") Include("CoreStory.js");

var IcePlane = globalThis.IcePlane = class IcePlane {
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
    if (Core.isCompletedBefore(5783)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(5777, "iceplane", "Spirit of Ice");
    if (!this.Story.QuestProgression(5778)) {
      Core.EnsureAccept(5778);
      Core.GetMapItem(5218, 1, "iceplane");
      Core.HuntMonster("iceplane", "Frozen Jellyfish", "Eternal Crystal", 21);
      Core.EnsureComplete(5778);
    }
    this.Story.MapItemQuest(5779, "iceplane", [5219, 5220]);
    if (!Core.isCompletedBefore(5780)) {
      Core.EquipClass(ClassType.Solo);
      if (!this.Story.QuestProgression(5780)) {
        Core.EnsureAccept(5780);
        Core.GetMapItem(5221, 1, "iceplane");
        Core.HuntMonster("iceplane", "Crystalline Shade", "Frozen Soul", 1);
        Core.EnsureComplete(5780);
      }
      Core.EquipClass(ClassType.Farm);
    }
    this.Story.KillQuest(5781, "iceplane", "Frostblade");
    this.Story.KillQuest(5782, "iceplane", "Animus of Ice");
    if (!Core.isCompletedBefore(5783)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(5783, "iceplane", "Enfield");
      Core.EquipClass(ClassType.Farm);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new IcePlane();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
