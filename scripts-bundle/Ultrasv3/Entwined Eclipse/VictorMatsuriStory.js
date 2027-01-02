// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/Entwined Eclipse/VictorMatsuriStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");

var VictorMatsuriStory = globalThis.VictorMatsuriStory = class VictorMatsuriStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline(merge = false) {
    if ((merge ? Core.isCompletedBefore(10291) : Core.isCompletedBefore(10294))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Kitsune Himawari", "NeOni", "Narcis Arrhythmia", "Haruki Matsuoka", "Lady Laidronette"];
    if (!this.Story.QuestProgression(10290)) {
      Core.HuntMonsterQuest(10290, ["victormatsuri", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10291)) {
      Core.HuntMonsterQuest(10291, ["victormatsuri", UseableMonsters[1], ClassType.Solo]);
    }
    if (merge) {
      return;
    }
    if (!this.Story.QuestProgression(10292)) {
      Core.HuntMonsterQuest(10292, ["victormatsuri", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10293)) {
      Core.HuntMonsterQuest(10293, ["victormatsuri", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10294)) {
      Core.HuntMonsterQuest(10294, ["victormatsuri", UseableMonsters[4], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VictorMatsuriStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
