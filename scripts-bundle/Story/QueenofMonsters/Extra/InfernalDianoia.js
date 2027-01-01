// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/InfernalDianoia.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialPast.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalParadise.js");

var InfernalDianoia = globalThis.InfernalDianoia = class InfernalDianoia {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get IP() { return __singleton("InfernalParadise"); }
  set IP(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(10094)) {
      return;
    }
    this.IP.Storyline();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Infernal Pegasus", "Bright Dominion", "Fallen Arthelyn", "Eudae", "Avatar of Life", "Avatar of Spirits", "Avatar of Time", "Aranx, Nightstar"];
    if (!this.Story.QuestProgression(10085)) {
      Core.HuntMonsterQuest(10085, ["infernaldianoia", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10086)) {
      Core.HuntMonsterQuest(10086, ["infernaldianoia", UseableMonsters[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10087, "infernaldianoia", 14174, 7);
    if (!this.Story.QuestProgression(10088)) {
      Core.EnsureAccept(10088);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("infernaldianoia", "Infernal Pegasus", "Infernal Flame", 10);
      Core.HuntMonster("infernaldianoia", "Bright Dominion", "Golden Horn", 5);
      Core.EnsureComplete(10088);
    }
    if (!this.Story.QuestProgression(10089)) {
      Core.HuntMonsterQuest(10089, ["infernaldianoia", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10090)) {
      Core.HuntMonsterQuest(10090, ["infernaldianoia", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10091)) {
      Core.EnsureAccept(10091);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("infernaldianoia", "Avatar of Life", "Life\u0027s Light");
      Core.HuntMonster("infernaldianoia", "Avatar of Spirits", "Spirits\u0027 Breath");
      Core.EnsureComplete(10091);
    }
    if (!this.Story.QuestProgression(10092)) {
      Core.HuntMonsterQuest(10092, ["infernaldianoia", UseableMonsters[6], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10093)) {
      Core.HuntMonsterQuest(10093, ["infernaldianoia", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10094)) {
      Core.HuntMonsterQuest(10094, ["infernaldianoia", UseableMonsters[7], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InfernalDianoia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
