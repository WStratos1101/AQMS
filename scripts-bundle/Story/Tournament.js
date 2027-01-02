// Transpiled by AQMS Roslyn AST Transpiler from Story/Tournament.cs
if (typeof Include === "function") Include("CoreStory.js");

var Tournament = globalThis.Tournament = class Tournament {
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
    if (Core.isCompletedBefore(2717)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(2708)) {
      Core.EnsureAccept(2708);
      Core.GetMapItem(1682, 5, "tournament");
      Core.HuntMonster("tournament", "Suspicious Spy Bot ", "Bot Disabled", 5);
      Core.EnsureComplete(2708);
    }
    if (!this.Story.QuestProgression(2709)) {
      Core.EnsureAccept(2709);
      Core.HuntMonster("tournament", "Mercenary", "Mercenary Slain", 4);
      Core.HuntMonster("tournament", "SandStalker", "Intruder Slain", 3);
      Core.EnsureComplete(2709);
    }
    this.Story.KillQuest(2710, "tournament", "Greenguard Bandit");
    if (!this.Story.QuestProgression(2711)) {
      Core.EnsureAccept(2711);
      Core.GetMapItem(1683, 1, "tournament");
      Core.HuntMonster("tournament", "Princess Tara", "Tara is Safe", 1);
      Core.EnsureComplete(2711);
    }
    this.Story.MapItemQuest(2712, "tournament", 1684);
    this.Story.KillQuest(2713, "tournament", "Khai Khaldun");
    this.Story.KillQuest(2714, "tournament", "Johann Wryce");
    this.Story.KillQuest(2715, "tournament", "Knight of Thorns");
    this.Story.KillQuest(2716, "tournament", "Roderick");
    this.Story.KillQuest(2717, "tournament", "Lord Brentan");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Tournament();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
