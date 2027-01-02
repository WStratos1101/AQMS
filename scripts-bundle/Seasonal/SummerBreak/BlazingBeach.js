// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/BlazingBeach.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");

var BlazingBeachStory = globalThis.BlazingBeachStory = class BlazingBeachStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (!Core.isSeasonalMapActive("blazingbeach")) {
      return;
    }
    if (Core.isCompletedBefore(8708)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8702, "blazingbeach", "Burning Bombadier");
    if (!this.Story.QuestProgression(8703)) {
      Core.EnsureAccept(8703);
      Core.HuntMonster("blazingbeach", "Magma Pirate", "Superheated Blade", 7);
      Core.HuntMonster("blazingbeach", "Scalding Shooter", "Burning Blunderbuss", 5);
      Core.HuntMonster("blazingbeach", "Magma Pirate", "Stolen Supplies", 10);
      Core.EnsureComplete(8703);
    }
    if (!this.Story.QuestProgression(8704)) {
      Core.EnsureAccept(8704);
      Core.GetMapItem(10252, 1, "blazingbeach");
      Core.HuntMonster("blazingbeach", "Burning Bombadier", "Packed Firebomb", 4);
      Core.EnsureComplete(8704);
    }
    if (!this.Story.QuestProgression(8705)) {
      Core.EnsureAccept(8705);
      Core.HuntMonster("blazingbeach", "Dao Treeant", "Cavern Wood", 12, false);
      Core.KillMonster("blazingbeach", "r2", "Right", "Burning Bombadier", "Redistributed Loot", 12, false);
      Core.HuntMonster("burningbeach", "Water Goblin", "Goblin Canteen", 5, false);
      Core.EnsureComplete(8705);
    }
    if (!this.Story.QuestProgression(8706)) {
      Core.EnsureAccept(8706);
      Core.HuntMonster("burningbeach", "Lavazard", "Lizard Lava", 5, false);
      Core.HuntMonster("burningbeach", "Lava Guardian", "Mage Magma", 5, false);
      Core.HuntMonster("blazingbeach", "Ruby Golem", "Flame Ruby", 3, false);
      Core.EnsureComplete(8706);
    }
    if (!this.Story.QuestProgression(8707)) {
      Core.EnsureAccept(8707);
      Core.GetMapItem(10253, 1, "blazingbeach");
      Core.HuntMonster("burningbeach", "Maladrite", "Maladrite\u0027s Storm Core", 1);
      Core.HuntMonster("burningbeach", "Shark", "Shark Skin", 5);
      Core.EnsureComplete(8707);
    }
    this.Story.KillQuest(8708, "blazingbeach", "Magma Blazebeard");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlazingBeachStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
