// Transpiled by AQMS Roslyn AST Transpiler from Story/Tower[mem].cs
if (typeof Include === "function") Include("CoreStory.js");

var Tower = globalThis.Tower = class Tower {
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
      Core.Logger("You must be a Member to complete Tower quests!");
      return;
    }
    if (Core.isCompletedBefore(1610)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1603, "trunk", "GreenGuard Basilisk");
    this.Story.MapItemQuest(1604, "tower", 836, 4);
    this.Story.MapItemQuest(1605, "tower", 837);
    this.Story.KillQuest(1606, "greenguardeast", "Spider");
    this.Story.KillQuest(1607, "tower", "Strange Knight");
    this.Story.MapItemQuest(1608, "tower", 838);
    this.Story.MapItemQuest(1609, "tower", 839, 12);
    if (!this.Story.QuestProgression(1610)) {
      Core.EnsureAccept(1610);
      Core.HuntMonsterMapID("tower", 6, "Baxter Defeated!");
      Core.EnsureComplete(1610);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Tower();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
