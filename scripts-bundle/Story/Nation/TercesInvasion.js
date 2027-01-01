// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/TercesInvasion.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/DeleuzeTundra.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");
if (typeof Include === "function") Include("Story/Nation/OblivionTundra.js");
if (typeof Include === "function") Include("Story/Nation/tercesarchive.js");

var TercesInvasion = globalThis.TercesInvasion = class TercesInvasion {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get TA() { return __singleton("TercesArchive"); }
  set TA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(10581)) {
      return;
    }
    this.TA.StoryLine();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Bloodthirsty Void", "Vampiric Devourer", "Void Cultist", "Archfiend Casimir", "Archfiend Vigneron", "Rodeleros Soldier", "Infinity Pool", "Elemental Fiend", "Archfiend Rodeleros"];
    if (!this.Story.QuestProgression(10572)) {
      Core.HuntMonsterQuest(10572, ["tercesinvasion", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10573)) {
      Core.HuntMonsterQuest(10573, ["tercesinvasion", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10574)) {
      Core.HuntMonsterQuest(10574, ["tercesinvasion", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10575)) {
      if (!this.Story.QuestProgression(10575)) {
        Core.EnsureAccept(10575);
        Core.GetMapItem(15432, 1, "tercesinvasion");
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("tercesinvasion", "Archfiend Casimir", "Archfiend Casimir Defeated", 1);
        Core.EnsureComplete(10575);
      }
    }
    if (!this.Story.QuestProgression(10576)) {
      if (!this.Story.QuestProgression(10576)) {
        Core.EnsureAccept(10576);
        Core.GetMapItem(15433, 1, "tercesinvasion");
        Core.HuntMonster("tercesinvasion", "Archfiend Vigneron", "Archfiend Vigneron Defeated", 1);
        Core.EnsureComplete(10576);
      }
    }
    if (!this.Story.QuestProgression(10577)) {
      Core.HuntMonsterQuest(10577, ["tercesinvasion", UseableMonsters[5], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10578)) {
      this.Story.MapItemQuest(10578, "tercesinvasion", [15434, 15435, 15436]);
    }
    if (!this.Story.QuestProgression(10579)) {
      Core.HuntMonsterQuest(10579, ["tercesinvasion", UseableMonsters[7], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10580)) {
      Core.EnsureAccept(10580);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("tercesinvasion", "Rodeleros Soldier", "Still Air", 2);
      Core.HuntMonster("tercesinvasion", "Elemental Fiend", "Windblades");
      Core.EnsureComplete(10580);
    }
    if (!this.Story.QuestProgression(10581)) {
      Core.HuntMonsterQuest(10581, ["tercesinvasion", UseableMonsters[8], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TercesInvasion();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
