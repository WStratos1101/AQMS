// Transpiled by AQMS Roslyn AST Transpiler from Story/NecroProject.cs
if (typeof Include === "function") Include("CoreStory.js");

var NecroProject = globalThis.NecroProject = class NecroProject {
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
    if (Core.isCompletedBefore(9901)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Noxborg", "Noxore", "Noxustrian", "Imperial Noxus"];
    if (!this.Story.QuestProgression(9897)) {
      Core.HuntMonsterQuest(9897, ["necrocavern", "Shadowstone Elemental", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9898)) {
      Core.HuntMonsterQuest(9898, ["necroproject", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9899)) {
      Core.HuntMonsterQuest(9899, ["necroproject", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9900)) {
      Core.HuntMonsterQuest(9900, ["necroproject", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9901)) {
      Core.HuntMonsterQuest(9901, ["necroproject", UseableMonsters[3], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NecroProject();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
