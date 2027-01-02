// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/SwaggysChateau.cs
if (typeof Include === "function") Include("CoreStory.js");

var SwaggysChateau = globalThis.SwaggysChateau = class SwaggysChateau {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CompleteStory();
    Core.SetOptions(false);
  }
  CompleteStory() {
    if (Core.isCompletedBefore(6198)) {
      return;
    }
    if (!Core.isSeasonalMapActive("chateau")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6188, "chateau", [5623, 5624, 5625, 5626]);
    this.Story.KillQuest(6189, "chateau", "Love Shrub");
    this.Story.KillQuest(6190, "chateau", ["Mood Slime", "Chinchilla"]);
    if (!this.Story.QuestProgression(6191)) {
      Core.EnsureAccept(6191);
      Core.BuyItem("chateau", 1548, "Admit One", 3);
      Core.EnsureComplete(6191);
    }
    if (!this.Story.QuestProgression(6192)) {
      Core.EnsureAcceptmultiple([6192, 6193, 6194, 6195]);
      Core.HuntMonster("chateau", "Hopeless Romantic", "Pretty Flowers", 6, false);
      Core.HuntMonster("chateau", "Barista", "\u0022Hot Drink\u0022", 5, false);
      Core.HuntMonster("chateau", "Stray Foam", "Floor Cleaned", 6, false);
      Core.GetMapItem(5627, 3, "chateau");
      Core.EnsureComplete(6193, 6194, 6195, 6192);
    }
    this.Story.KillQuest(6196, "chateau", "Important Guest");
    this.Story.KillQuest(6197, "chateau", "Bouncer");
    this.Story.KillQuest(6198, "chateau", "Pinky");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SwaggysChateau();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
