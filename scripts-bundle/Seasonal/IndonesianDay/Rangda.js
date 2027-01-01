// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/IndonesianDay/Rangda.cs
if (typeof Include === "function") Include("CoreStory.js");

var RangdaSeasonal = globalThis.RangdaSeasonal = class RangdaSeasonal {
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
    if (!Core.isSeasonalMapActive("rangda")) {
      return;
    }
    if (Core.isCompletedBefore(7622)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7617)) {
      Core.EnsureAccept(7617);
      Core.HuntMonster("rangda", "Flowering Bush", "Red Rose");
      Core.HuntMonster("rangda", "Flowering Bush", "White Rose");
      Core.HuntMonster("rangda", "Flowering Bush", "Kanthil Flower");
      Core.HuntMonster("rangda", "Flowering Bush", "Telon Flower");
      Core.HuntMonster("rangda", "Flowering Bush", "Orchid");
      Core.HuntMonster("rangda", "Flowering Bush", "Jasmine");
      Core.HuntMonster("rangda", "Flowering Bush", "Kenanga Flower");
      Core.EnsureComplete(7617);
    }
    this.Story.KillQuest(7618, "rangda", "Leyak");
    if (!this.Story.QuestProgression(7619)) {
      Core.EnsureAccept(7619);
      Core.GetMapItem(7526, 4, "rangda");
      Core.HuntMonster("rangda", "Leyak", "Blood of the Leyak", 4);
      Core.EnsureComplete(7619);
    }
    this.Story.KillQuest(7620, "rangda", "Tuyul");
    if (!this.Story.QuestProgression(7621)) {
      Core.EnsureAccept(7621);
      Core.GetMapItem(7527, 1, "rangda");
      Core.HuntMonster("rangda", "Leyak", "Evil Spirits Slain", 10);
      Core.EnsureComplete(7621);
    }
    this.Story.KillQuest(7622, "rangda", "Rangda");
    Core.Logger("Rangda Storyline Complete");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RangdaSeasonal();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
