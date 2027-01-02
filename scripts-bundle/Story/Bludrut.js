// Transpiled by AQMS Roslyn AST Transpiler from Story/Bludrut.cs
if (typeof Include === "function") Include("CoreStory.js");

var Bludrut = globalThis.Bludrut = class Bludrut {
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
    if ((((Core.IsMember && Core.isCompletedBefore(1692))) || ((!Core.IsMember && Core.isCompletedBefore(102))))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(100, "bludrut", "Rattlebones");
    this.Story.KillQuest(101, "bludrut", "Rock Elemental");
    this.Story.KillQuest(102, "bludrut2", "Shadow Creeper");
    if (Core.IsMember) {
      this.Story.KillQuest(103, "bludrut2", "Fire Elemental");
    }
    if (Core.IsMember) {
      this.Story.KillQuest(104, "bludrut3", "Siren");
      this.Story.KillQuest(105, "bludrut3", "Ice Elemental");
    }
    if (Core.IsMember) {
      this.Story.KillQuest(106, "bludrut4", "Shadow Serpent");
      this.Story.KillQuest(107, "bludrut4", "Evil Elemental");
    }
    if (Core.IsMember) {
      this.Story.MapItemQuest(1685, "bludrut", 891);
      this.Story.KillQuest(1686, "bludrut", "Rattlebones");
      this.Story.KillQuest(1687, "bludrut2", "Shadow Creeper");
      this.Story.MapItemQuest(1688, "bludrut2", 892);
      if (!this.Story.QuestProgression(1689)) {
        Core.EnsureAccept(1689);
        Core.HuntMonster("bludrut2", "Shadow Creeper", "Shadow Creeper Tallow", 5);
        Core.HuntMonster("bludrut", "Rattlebones", "Rattlebones\u0027 Bones", 5);
        Core.HuntMonster("bludrut", "Rock Elemental", "Rock Elemental Spark");
        Core.EnsureComplete(1689);
      }
      this.Story.MapItemQuest(1690, "bludrut3", 894);
      this.Story.KillQuest(1691, "bludrut3", "IT");
      this.Story.MapItemQuest(1692, "bludrut2", 893);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Bludrut();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
