// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/FiendVoid.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/DeleuzeTundra.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");
if (typeof Include === "function") Include("Story/Nation/OblivionTundra.js");
if (typeof Include === "function") Include("Story/Nation/tercesarchive.js");

var FiendVoid = globalThis.FiendVoid = class FiendVoid {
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
    this.FiendVoid_Questline();
    Core.SetOptions(false);
  }
  FiendVoid_Questline() {
    if (Core.isCompletedBefore(10569)) {
      return;
    }
    this.TA.StoryLine();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Blood Fiend", "The Hushed", "Blood Coccoon", "Void Fang", "Arachnid Seeker", "Crystalized Coccoon", "Archfiend Casimir"];
    if (!this.Story.QuestProgression(10560)) {
      Core.HuntMonsterQuest(10560, ["fiendvoid", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10561)) {
      Core.HuntMonsterQuest(10561, ["fiendvoid", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10562)) {
      this.Story.MapItemQuest(10562, "fiendvoid", 15413);
      this.Story.MapItemQuest(10562, "fiendvoid", 15415);
    }
    if (!this.Story.QuestProgression(10563)) {
      Core.EnsureAccept(10563);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("fiendvoid", "The Hushed", "Acrid Smoke", 3);
      Core.HuntMonster("fiendvoid", "Blood Fiend", "Ball of Veins", 6);
      Core.EnsureComplete(10563);
    }
    if (!this.Story.QuestProgression(10564)) {
      Core.HuntMonsterQuest(10564, ["fiendvoid", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10565)) {
      Core.HuntMonsterQuest(10565, ["fiendvoid", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10566)) {
      if (!this.Story.QuestProgression(10566)) {
        Core.EnsureAccept(10566);
        Core.GetMapItem(15414, 1, "fiendvoid");
        Core.HuntMonster("fiendvoid", "Arachnid Seeker", "Crystalized Pupa", 9);
        Core.EnsureComplete(10566);
      }
    }
    if (!this.Story.QuestProgression(10567)) {
      Core.HuntMonsterQuest(10567, ["fiendvoid", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10568)) {
      Core.EnsureAccept(10568);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("fiendvoid", "Void Fang", "Mutated Scales", 2);
      Core.HuntMonster("fiendvoid", "Arachnid Seeker", "Seeker Legs", 40);
      Core.EnsureComplete(10568);
    }
    if (!this.Story.QuestProgression(10569)) {
      Core.HuntMonsterQuest(10569, ["fiendvoid", UseableMonsters[6], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendVoid();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
