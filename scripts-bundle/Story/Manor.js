// Transpiled by AQMS Roslyn AST Transpiler from Story/Manor.cs
if (typeof Include === "function") Include("CoreStory.js");

var Manor = globalThis.Manor = class Manor {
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
    if (Core.isCompletedBefore(1062)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1058, "Manor", "Amethyst Golem");
    this.Story.MapItemQuest(1059, "Manor", 403, 10);
    if (!this.Story.QuestProgression(1060)) {
      Core.EnsureAccept(1060);
      Core.GetMapItem(402, 1, "Manor");
      Core.HuntMonster("manor", "Frigid Frogdrake", "Frigid Frogdrake Horn", 7);
      Core.EnsureComplete(1060);
    }
    this.Story.MapItemQuest(1061, "Manor", 404, 10);
    this.Story.KillQuest(1062, "Manor", "Bird of Paradise");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Manor();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
