// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/EbilCorpIB.cs
if (typeof Include === "function") Include("CoreStory.js");

var EbilCorpIB = globalThis.EbilCorpIB = class EbilCorpIB {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(10968) || !Core.isSeasonalMapActive("ebilcorpib"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Ebilcorp IB Drone", "IB Printer"];
    if (!this.Story.QuestProgression(10965)) {
      Core.EnsureAccept(10965);
      this.Story.MapItemQuest(10965, "ebilcorpib", 16451);
      this.Story.MapItemQuest(10965, "ebilcorpib", 16452);
      Core.EnsureComplete(10965);
    }
    if (!this.Story.QuestProgression(10966)) {
      this.Story.KillQuest(10966, "ebilcorpib", UseableMonsters[0]);
    }
    if (!this.Story.QuestProgression(10967)) {
      this.Story.KillQuest(10967, "ebilcorpib", UseableMonsters[0]);
    }
    if (!this.Story.QuestProgression(10968)) {
      this.Story.KillQuest(10968, "ebilcorpib", UseableMonsters[1]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EbilCorpIB();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
