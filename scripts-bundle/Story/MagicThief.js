// Transpiled by AQMS Roslyn AST Transpiler from Story/MagicThief.cs
if (typeof Include === "function") Include("CoreStory.js");

var MagicThief = globalThis.MagicThief = class MagicThief {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(1916)) {
      return;
    }
    this.Story.MapItemQuest(1908, "twilightslums", 952);
    this.Story.KillQuest(1909, "twilightslums", "Subrysa");
    this.Story.MapItemQuest(1910, "twilightslums", 954);
    this.Story.MapItemQuest(1911, "palace", 955);
    this.Story.MapItemQuest(1912, "palace", 956);
    this.Story.MapItemQuest(1913, "twilightslums", 957);
    this.Story.MapItemQuest(1914, "twilightslums", 958);
    if (!this.Story.QuestProgression(1915)) {
      Core.EnsureAccept(1915);
      Core.HuntMonster("palace", "Deorysa", "Deorysa Slain", 15);
      Core.EnsureComplete(1915);
    }
    this.Story.ChainQuest(1916);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MagicThief();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
