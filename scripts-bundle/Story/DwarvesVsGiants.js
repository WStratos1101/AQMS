// Transpiled by AQMS Roslyn AST Transpiler from Story/DwarvesVsGiants.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var DwarvesVsGiants = globalThis.DwarvesVsGiants = class DwarvesVsGiants {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore((Core.IsMember ? 2785 : 2783))) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(2778, "dvg", "Draam");
    this.Story.KillQuest(2779, "dvg", "Tergum");
    this.Story.KillQuest(2780, "dvg", "Slork");
    this.Story.KillQuest(2781, "dvg", "Krashh");
    if (!this.Story.QuestProgression(2782)) {
      Core.EnsureAccept(2782);
      Core.HuntMonster("dvg", "Blixx", "Blixx Defeated", 1);
      Core.HuntMonster("dvg", "Meatball", "Meatball Defeated", 1);
      Core.EnsureComplete(2782);
    }
    this.Story.KillQuest(2783, "dvg", "Munthor");
    if (Core.IsMember) {
      this.Story.KillQuest(2784, "dvgchallenge", "Meatball");
      this.Story.KillQuest(2785, "dvgchallenge", "Blixx");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DwarvesVsGiants();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
