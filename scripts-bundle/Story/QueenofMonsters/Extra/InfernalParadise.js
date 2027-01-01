// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/InfernalParadise.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialPast.js");

var InfernalParadise = globalThis.InfernalParadise = class InfernalParadise {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CP() { return __singleton("CelestialPast"); }
  set CP(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(10081)) {
      return;
    }
    this.CP.CompleteCeletialPast();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Infernal Mage", "Infernal Malxas", "Infernal Knight", "Akh-a", "Maah-na", "Azalith"];
    if (!this.Story.QuestProgression(10073)) {
      Core.HuntMonsterQuest(10073, ["infernalparadise", UseableMonsters[0], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10074, "infernalparadise", 14158, 5);
    if (!this.Story.QuestProgression(10075)) {
      Core.HuntMonsterQuest(10075, ["infernalparadise", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10076)) {
      Core.HuntMonsterQuest(10076, ["infernalparadise", UseableMonsters[2], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10077, "infernalparadise", 14159, 5);
    if (!this.Story.QuestProgression(10078)) {
      Core.EnsureAccept(10078);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("infernalparadise", "Akh-a", "Akh-a\u0027s Halo");
      Core.HuntMonster("infernalparadise", "Maah-na", "Maah-na\u0027s Halo");
      Core.EnsureComplete(10078);
    }
    this.Story.MapItemQuest(10079, "infernalparadise", 14160, 6);
    if (!this.Story.QuestProgression(10080)) {
      Core.HuntMonsterQuest(10080, ["infernalparadise", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10083)) {
      Core.HuntMonsterQuest(10083, ["infernalparadise", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10081)) {
      Core.HuntMonsterQuest(10081, ["infernalparadise", UseableMonsters[5], ClassType.Dodge]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InfernalParadise();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
