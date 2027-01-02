// Transpiled by AQMS Roslyn AST Transpiler from Story/Cornelis[mem].cs
if (typeof Include === "function") Include("CoreStory.js");

var Cornelis = globalThis.Cornelis = class Cornelis {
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
    if ((!Core.IsMember || Core.isCompletedBefore(1632))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1625, "cornelis", 856);
    this.Story.MapItemQuest(1626, "cornelis", 857, 20);
    this.Story.KillQuest(1627, "cornelis", "Gargoyle");
    if (!this.Story.QuestProgression(1628)) {
      Core.EnsureAccept(1628);
      Core.BuyItem("yulgar", 366, "The Lens of Cornelis");
      Core.EnsureComplete(1628);
    }
    this.Story.MapItemQuest(1629, "cornelis", 858);
    this.Story.KillQuest(1630, "cornelis", "Gargantugoyle");
    this.Story.MapItemQuest(1631, "cornelis", 859);
    Core.EnsureAccept(1632);
    Core.HuntMonster("cornelis", "Gargoyle", "Gargoyle Horn", 100, false, false);
    Core.EnsureComplete(1632);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Cornelis();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
