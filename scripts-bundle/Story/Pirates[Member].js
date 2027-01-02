// Transpiled by AQMS Roslyn AST Transpiler from Story/Pirates[Member].cs
if (typeof Include === "function") Include("CoreStory.js");

var Pirates = globalThis.Pirates = class Pirates {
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
    if ((Core.isCompletedBefore(1541) || !Core.IsMember)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1534, "pirates", 769, 3);
    this.Story.KillQuest(1535, "pirates", "Undead Pirate");
    this.Story.MapItemQuest(1536, "pirates", 770);
    this.Story.KillQuest(1537, "pirates", "Undead Pirate");
    this.Story.KillQuest(1538, "pirates", "Undead Pirate");
    this.Story.KillQuest(1539, "pirates", "Undead Pirate");
    this.Story.MapItemQuest(1540, "pirates", 771, 10);
    if (!this.Story.QuestProgression(1541)) {
      Core.EnsureAccept(1541);
      Core.GetMapItem(772, 10, "pirates");
      Core.HuntMonster("pirates", "Undead Pirate", "Fuse", 10);
      Core.EnsureComplete(1541);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Pirates();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
