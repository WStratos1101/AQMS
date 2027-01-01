// Transpiled by AQMS Roslyn AST Transpiler from Story/Ubear.cs
if (typeof Include === "function") Include("CoreStory.js");

var Ubear = globalThis.Ubear = class Ubear {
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
    if (Core.isCompletedBefore(7442)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.BuyQuest(7430, "ubear", 1851, "Ubear Token");
    this.Story.KillQuest(7431, "ubear", "Giant Bee");
    if (!this.Story.QuestProgression(7432)) {
      Core.EnsureAccept(7432);
      Core.GetMapItem(7199, 5, "ubear");
      Core.HuntMonster("ubear", "Honey Glob", "Honey Cleaned", 10);
      Core.EnsureComplete(7432);
    }
    if (!this.Story.QuestProgression(7433)) {
      Core.EnsureAccept(7433);
      Core.GetMapItem(7200, 1, "ubear");
      Core.HuntMonster("ubear", "Giant Bee", "Strong Stinger", 8);
      Core.EnsureComplete(7433);
    }
    this.Story.KillQuest(7434, "ubear", "Lil\u0027 Poot");
    this.Story.KillQuest(7435, "ubear", "Cornholio");
    this.Story.BuyQuest(7436, "limft", 1852, "LIMFT Token");
    this.Story.KillQuest(7437, "limft", "Electrical Fire");
    if (!this.Story.QuestProgression(7438)) {
      Core.EnsureAccept(7438);
      Core.GetMapItem(7201, 6, "limft");
      Core.HuntMonster("limft", "Smoke Elemental", "Smoke Elemental Slain", 10);
      Core.EnsureComplete(7438);
    }
    if (!this.Story.QuestProgression(7439)) {
      Core.EnsureAccept(7439);
      Core.GetMapItem(7202, 5, "limft");
      Core.HuntMonster("limft", "Smoke Elemental", "Nuts", 5);
      Core.HuntMonster("limft", "Smoke Elemental", "Bolts", 5);
      Core.EnsureComplete(7439);
    }
    this.Story.MapItemQuest(7440, "limft", 7203, 6);
    this.Story.KillQuest(7441, "limft", "Sock Golem");
    this.Story.KillQuest(7442, "limft", "Ubear");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Ubear();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
