// Transpiled by AQMS Roslyn AST Transpiler from Story/SwordHavenMaze.cs
if (typeof Include === "function") Include("CoreStory.js");

var SwordHavenMaze = globalThis.SwordHavenMaze = class SwordHavenMaze {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SwordHavenMazeQuests();
    Core.SetOptions(false);
  }
  SwordHavenMazeQuests() {
    if (Core.isCompletedBefore(10809)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Noble Ghost", "Feral Boar", "Undead Prisoner", "Extinction Artist", "Aficionado Cosima "];
    if (!this.Story.QuestProgression(10800)) {
      this.Story.MapItemQuest(10800, "swordhavenmaze", 15945);
    }
    if (!this.Story.QuestProgression(10801)) {
      this.Story.MapItemQuest(10801, "swordhavenmaze", 15946);
    }
    if (!this.Story.QuestProgression(10802)) {
      this.Story.MapItemQuest(10802, "swordhavenmaze", 15947);
    }
    if (!this.Story.QuestProgression(10803)) {
      this.Story.MapItemQuest(10803, "swordhavenmaze", 15948);
    }
    if (!this.Story.QuestProgression(10804)) {
      this.Story.MapItemQuest(10804, "swordhavenmaze", 15949);
    }
    if (!this.Story.QuestProgression(10806)) {
      this.Story.MapItemQuest(10806, "swordhavenmaze", 15950);
    }
    if (!this.Story.QuestProgression(10807)) {
      this.Story.MapItemQuest(10807, "swordhavenmaze", 15951);
    }
    if (!this.Story.QuestProgression(10808)) {
      Core.HuntMonsterQuest(10808, ["swordhavenmaze", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10809)) {
      Core.HuntMonsterQuest(10809, ["swordhavenmaze", UseableMonsters[4], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SwordHavenMaze();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
