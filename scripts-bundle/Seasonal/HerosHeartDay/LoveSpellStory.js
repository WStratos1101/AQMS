// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/LoveSpellStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var LoveSpell = globalThis.LoveSpell = class LoveSpell {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.LoveSpellScript();
    Core.SetOptions(false);
  }
  LoveSpellScript() {
    if (!Core.isSeasonalMapActive("lovespell")) {
      return;
    }
    if (Core.isCompletedBefore(7934)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7925, "lovespell", "Chinchilla");
    this.Story.KillQuest(7926, "lovespell", "Love Shrub");
    this.Story.KillQuest(7927, "lovespell", "Spring Tog");
    this.Story.KillQuest(7928, "lovespell", "Love Shrub");
    this.Story.KillQuest(7929, "lovespell", "Chinchilla");
    this.Story.KillQuest(7930, "lovespell", "Mood Slime");
    this.Story.KillQuest(7931, "lovespell", "Spring Tog");
    this.Story.KillQuest(7932, "lovespell", "Love Shrub");
    this.Story.KillQuest(7933, "lovespell", "Mood Slime");
    this.Story.KillQuest(7934, "lovespell", "Stolen Heart");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LoveSpell();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
