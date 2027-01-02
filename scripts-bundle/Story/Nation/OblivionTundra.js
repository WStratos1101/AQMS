// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/OblivionTundra.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/DeleuzeTundra.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");

var OblivionTundra = globalThis.OblivionTundra = class OblivionTundra {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get DT() { return __singleton("DeleuzeTundraStory"); }
  set DT(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(10045)) {
      return;
    }
    this.DT.DeleuzeTundra();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Empty Creature", "Hushed", "Withered Archfiend", "Oblivion Magus ", "Ettin Fiend", "Archfiend Oblivion", "Infinity Pool"];
    if (!this.Story.QuestProgression(10036)) {
      Core.EnsureAccept(10036);
      Core.GetMapItem(14064, 1, "obliviontundra");
      Core.HuntMonster("obliviontundra", "Empty Creature", "Pale Pelt", 12);
      Core.EnsureComplete(10036);
    }
    this.Story.MapItemQuest(10037, [[14065, 5, "obliviontundra"], [14066, 1, "obliviontundra"]]);
    if (!this.Story.QuestProgression(10038)) {
      Core.HuntMonsterQuest(10038, ["obliviontundra", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10039)) {
      Core.EnsureAccept(10039);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("obliviontundra", "Hushed", "Soiled Contract", 2);
      Core.HuntMonster("obliviontundra", "Empty Creature", "Gray Meat", 4);
      Core.EnsureComplete(10039);
    }
    if (!this.Story.QuestProgression(10040)) {
      Core.HuntMonsterQuest(10040, ["obliviontundra", UseableMonsters[2], ClassType.Solo]);
    }
    this.Story.MapItemQuest(10041, [[14067, 3, "obliviontundra"], [14068, 1, "obliviontundra"]]);
    if (!this.Story.QuestProgression(10042)) {
      Core.HuntMonsterQuest(10042, ["obliviontundra", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10043)) {
      Core.HuntMonsterQuest(10043, ["obliviontundra", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10044)) {
      Core.EnsureAccept(10044);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("obliviontundra", "Oblivion Magus", "Magus\u0027 Gray Soul", 6);
      Core.HuntMonster("obliviontundra", "Ettin Fiend", "Ettin Core", 3);
      Core.EnsureComplete(10044);
    }
    if (!this.Story.QuestProgression(10045)) {
      Core.HuntMonsterQuest(10045, ["obliviontundra", UseableMonsters[5], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new OblivionTundra();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
