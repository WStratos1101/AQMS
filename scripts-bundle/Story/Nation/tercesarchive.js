// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/tercesarchive.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/DeleuzeTundra.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");
if (typeof Include === "function") Include("Story/Nation/OblivionTundra.js");

var TercesArchive = globalThis.TercesArchive = class TercesArchive {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get OblivionTundra() { return __singleton("OblivionTundra"); }
  set OblivionTundra(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(10557)) {
      return;
    }
    this.OblivionTundra.Storyline();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Oblivion Magus", "Fiendish Devourer", "Nightmare Fiend", "Wasted Clone", "Fiend of Voracity"];
    if (!this.Story.QuestProgression(10549)) {
      Core.HuntMonsterQuest(10549, ["tercesarchive", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10550)) {
      Core.HuntMonsterQuest(10550, ["tercesarchive", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10551)) {
      Core.EnsureAccept(10551);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("tercesarchive", "Fiendish Devourer", "Devourer Throat", 3);
      Core.HuntMonster("tercesarchive", "Oblivion Magus", "Oblivion Nihil", 3);
      Core.EnsureComplete(10551);
    }
    if (!this.Story.QuestProgression(10552)) {
      this.Story.MapItemQuest(10552, "tercesarchive", 15393);
      this.Story.MapItemQuest(10552, "tercesarchive", 15394);
    }
    if (!this.Story.QuestProgression(10553)) {
      Core.HuntMonsterQuest(10553, ["tercesarchive", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10554)) {
      Core.HuntMonsterQuest(10554, ["tercesarchive", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10555)) {
      Core.EnsureAccept(10555);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("tercesarchive", "Wasted Clone", "Cloned Face", 3);
      Core.HuntMonster("tercesarchive", "Nightmare Fiend", "Nightmarish Scream", 6);
      Core.EnsureComplete(10555);
    }
    if (!this.Story.QuestProgression(10556)) {
      Core.HuntMonsterQuest(10556, ["tercesarchive", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10557)) {
      this.Story.MapItemQuest(10557, "tercesarchive", 15395);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TercesArchive();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
