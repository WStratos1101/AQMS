// Transpiled by AQMS Roslyn AST Transpiler from Story/Asylum.cs
if (typeof Include === "function") Include("CoreStory.js");

var Asylum = globalThis.Asylum = class Asylum {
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
    if (Core.isCompletedBefore(2466)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(2454, "mirrormaze", "Insane Ghoul");
    this.Story.MapItemQuest(2455, "mirrormaze", 1522);
    this.Story.MapItemQuest(2456, "mirrormaze", 1523, 6);
    this.Story.KillQuest(2457, "mirrormaze", "Insane Ghoul");
    this.Story.MapItemQuest(2458, "mirrormaze", 1524);
    this.Story.MapItemQuest(2459, "catacombs", [1525, 1526, 1527, 1528, 1529, 1530]);
    this.Story.KillQuest(2460, "catacombs", "Scorpion Cultist");
    this.Story.MapItemQuest(2461, "catacombs", 1531);
    this.Story.KillQuest(2462, "catacombs", "Scorpion Cultist");
    this.Story.MapItemQuest(2463, "catacombs", 1532, 10);
    this.Story.MapItemQuest(2464, "catacombs", 1533);
    if (!this.Story.QuestProgression(2465)) {
      Core.EnsureAccept(2465);
      Core.KillMonster("catacombs", "Frame6", "Left", "Dr. De\u0027Sawed", "Disarmed De\u0027Sawed");
      Core.EnsureComplete(2465);
    }
    if (!this.Story.QuestProgression(2466)) {
      Core.EnsureAccept(2466);
      Core.KillMonster("catacombs", "Boss2", "Left", "Dr. De\u0027Sawed", "De\u0027Sawed Defeated");
      Core.EnsureComplete(2466);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Asylum();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
