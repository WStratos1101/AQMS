// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/FrostvalInJuly/frostblademaster.cs
if (typeof Include === "function") Include("CoreStory.js");

var FrostBladeMaster = globalThis.FrostBladeMaster = class FrostBladeMaster {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.SagaName();
    Core.SetOptions(false);
  }
  SagaName() {
    if ((Core.isCompletedBefore(6992) || !Core.isSeasonalMapActive("akibalight"))) {
      Core.Logger("You\u0027ve already completed this storyline");
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6982)) {
      Core.EnsureAccept(6982);
      Core.KillMonster("junkyard", "r2", "Left", "Tsukumo-Gami", "Festival Lantern", 11);
      Core.EnsureComplete(6982);
    }
    this.Story.KillQuest(6983, "greenshell", "Tsurubebi");
    this.Story.KillQuest(6984, "yokaiboat", "Kappa Ninja");
    this.Story.MapItemQuest(6985, "akibalight", 49148, 8);
    this.Story.MapItemQuest(6985, "akibalight", 49149, 11);
    this.Story.KillQuest(6986, "yokaigrave", "Skello Kitty");
    if (!this.Story.QuestProgression(6987)) {
      Core.EnsureAccept(6987);
      Core.HuntMonster("bamboo", "Tanuki", "Bamboo Carafe", 1);
      Core.HuntMonster("bamboo", "Tanuki", "Bamboo Cup", 4);
      Core.EnsureComplete(6987);
    }
    this.Story.KillQuest(6988, "pirates", "Fishwing");
    this.Story.KillQuest(6989, "hachiko", "Ninja Nopperabo");
    this.Story.KillQuest(6990, "pirates", "Shark Bait");
    this.Story.KillQuest(6991, "odokuro", "O-dokuro");
    this.Story.KillQuest(6992, "bamboo", "Bamboo Wisp");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FrostBladeMaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
