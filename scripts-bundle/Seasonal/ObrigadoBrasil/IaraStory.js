// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/ObrigadoBrasil/IaraStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var Iara = globalThis.Iara = class Iara {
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
    if ((Core.isCompletedBefore(8261) || !Core.isSeasonalMapActive("iara"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8258, "iara", "Earth Elemental");
    if (!this.Story.QuestProgression(8259)) {
      Core.EnsureAccept(8259);
      Core.HuntMonster("iara", "Bandit", "Bandit Captured", 3);
      Core.HuntMonster("iara", "Treasure Hunter", "Treasure Hunter Scared Off", 3);
      Core.EnsureComplete(8259);
    }
    this.Story.KillQuest(8260, "iara", "Seed Spitter");
    this.Story.KillQuest(8261, "iara", "Iara");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Iara();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
