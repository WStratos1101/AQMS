// Transpiled by AQMS Roslyn AST Transpiler from Story/Noobshire.cs
if (typeof Include === "function") Include("CoreStory.js");

var Noobshire = globalThis.Noobshire = class Noobshire {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.doAll();
    Core.SetOptions(false);
  }
  doAll() {
    this.Story.PreLoad(this);
    this.RolithQuests();
    this.LowellCatQuests();
  }
  RolithQuests() {
    if (Core.isCompletedBefore(118)) {
      return;
    }
    this.Story.KillQuest(32, "noobshire", "Kittarian Mouse Eater");
    if (!this.Story.QuestProgression(33)) {
      Core.EnsureAccept(33);
      Core.GetMapItem(11, 6, "noobshire");
      Core.HuntMonster("noobshire", "Horc Noob", "Horc Cheese", 1);
      Core.EnsureComplete(33);
    }
    this.Story.KillQuest(35, "noobshire", "Kittarian Mouse Eater");
    this.Story.KillQuest(36, "noobshire", "Kittarian Mouse Flayer");
    this.Story.KillQuest(37, "noobshire", "Horc Noob");
    this.Story.KillQuest(38, "noobshire", "Horc Trainer");
    if (!this.Story.QuestProgression(39)) {
      Core.EnsureAccept(39);
      Core.GetMapItem(12, 1, "noobshire");
      Core.HuntMonster("noobshire", "Horc Noob", "Rat King Clue", 1);
      Core.EnsureComplete(39);
    }
    this.Story.KillQuest(117, "Tutor", "Horc Noob");
    this.Story.KillQuest(118, "Tutor", "Horc Tutor Trainer");
  }
  LowellCatQuests() {
    if (!Core.IsMember) {
      return;
    }
    if (Core.isCompletedBefore(2196)) {
      return;
    }
    this.Story.KillQuest(2188, "orctown", "General Porkon");
    this.Story.KillQuest(2189, "noobshire", "Horc Noob");
    if (!this.Story.QuestProgression(2190)) {
      Core.EnsureAccept(2190);
      Core.HuntMonster("newbie", "Dogear", "Front Wheel Location");
      Core.HuntMonster("newbie", "Dogear", "Frame Location");
      Core.HuntMonster("newbie", "Dogear", "Back Wheel Location");
      Core.EnsureComplete(2190);
    }
    this.Story.MapItemQuest(2191, "bloodtusk", 1270);
    this.Story.KillQuest(2192, "bloodtusk", "Horc Boar Scout");
    this.Story.KillQuest(2193, "bloodtusk", "Rhison");
    this.Story.MapItemQuest(2194, "noobshire", 1271);
    this.Story.KillQuest(2195, "sandport", "Horc Sell-Sword");
    this.Story.KillQuest(2196, "giant", "Giant Cat");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Noobshire();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
