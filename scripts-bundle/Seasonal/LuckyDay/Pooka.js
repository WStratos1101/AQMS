// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/LuckyDay/Pooka.cs
if (typeof Include === "function") Include("CoreStory.js");

var PookaStory = globalThis.PookaStory = class PookaStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CompletePooka();
    Core.SetOptions(false);
  }
  CompletePooka() {
    if (!Core.isSeasonalMapActive("pooka")) {
      return;
    }
    if (Core.isCompletedBefore(7962)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Amethyst Faerie Wings");
    this.Story.KillQuest(7959, "pooka", "Sneevilchaun");
    this.Story.KillQuest(7960, "pooka", "Lucky Treeant");
    this.Story.KillQuest(7961, "pooka", "Faerie");
    this.Story.KillQuest(7962, "pooka", "Pooka");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PookaStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
