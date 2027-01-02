// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/MeateorHunt.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var MeateorHunt = globalThis.MeateorHunt = class MeateorHunt {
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
    if (!Core.isSeasonalMapActive("MeateorTown")) {
      return;
    }
    if (Core.isCompletedBefore(8628)) {
      Core.Logger("StoryLine Complet: Meateor Hunt");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8612, "MeateorTown", "Giant ChickenCow");
    if (!this.Story.QuestProgression(8614)) {
      Core.EnsureAccept(8614);
      Core.HuntMonster("EarthStorm", "Blue Chick", "Tiny Blue Freggment");
      Core.HuntMonster("Mythsong", "Pink Chick", "Tiny Pink Freggment");
      Core.HuntMonster("WaterStorm", "Purple Chick", "Tiny Purple Freggment");
      Core.HuntMonster("GreenguardWest", "Green Chick", "Tiny Green Freggment");
      Core.HuntMonster("DarkoviaGrave", "Rainbow Chick", "Tiny Rainbow Freggment");
      Core.EnsureComplete(8614);
    }
    this.Story.KillQuest(8615, "Battlefowl", "Chicken");
    if (!this.Story.QuestProgression(8616)) {
      Core.EnsureAccept(8616);
      Core.HuntMonsterMapID("Uppercity", 8, "Nested Freggment", 8);
      Core.EnsureComplete(8616);
    }
    if (!this.Story.QuestProgression(8617)) {
      Core.EnsureAccept(8617);
      Core.HuntMonster("comet", "Vaderix", "Slimy Freggments", 5);
      Core.HuntMonster("comet", "Vaderix", "Even Slimier Freggment", 1);
      Core.EnsureComplete(8617);
    }
    this.Story.KillQuest(8618, "BattleFowl", "ChickenCow");
    if (!this.Story.QuestProgression(8619)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(8619);
      Core.HuntMonster("BattleFowl", "Sabertooth Chicken", "Pointy Freggment", 8);
      Core.HuntMonster("MeateorTown", "Red Chicken", "Red Freggment", 10);
      Core.HuntMonster("DfLesson", "Chaotic Chicken", "Chaotic Freggment", 6);
      Core.EnsureComplete(8619);
    }
    if (!this.Story.QuestProgression(8620)) {
      Core.EnsureAccept(8620);
      Core.HuntMonster("ashfallcamp", "Blackrawk", "Black Rocky Freggment", 1);
      Core.HuntMonster("ashfallcamp", "Smoldur", "Smoldering Freggment", 1);
      Core.HuntMonster("ashfallcamp", "Infernus", "Infernal Freggment", 1);
      Core.EnsureComplete(8620);
    }
    if (!this.Story.QuestProgression(8621)) {
      Core.EnsureAccept(8621);
      Core.HuntMonster("crashruins", "Unlucky Explorer", "Ruined Freggment", 8);
      Core.HuntMonster("crashruins", "CluckMoo Idol", "Idolized Freggment", 1);
      Core.EnsureComplete(8621);
    }
    if (!this.Story.QuestProgression(8622)) {
      Core.EnsureAccept(8622);
      Core.HuntMonster("northlands", "Ice Symbiote", "Frosty Freggment", 15);
      Core.HuntMonster("northlands", "Ice Symbiote", "25 Below Freggment", 1);
      Core.EnsureComplete(8622);
    }
    Bot.Quests.UpdateQuest(8000);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8623, "astravia", "The Moon");
    if (!this.Story.QuestProgression(8624)) {
      Core.EnsureAccept(8624);
      Core.HuntMonster("future", "The Collector", "Collected Freggment", 10);
      Core.HuntMonster("future", "The Collector", "Private Collection Freggment", 3);
      Core.EnsureComplete(8624);
    }
    if (!this.Story.QuestProgression(8625)) {
      Core.EnsureAccept(8625);
      Core.HuntMonster("byrodax", "Byro-Dax Monstrosity", "Poached Freggment", 1);
      Core.HuntMonster("byrodax", "Space Goop", "Goopy Freggment", 6);
      Core.HuntMonster("byrodax", "Mutated Critter", "Mutated Freggment", 12);
      Core.EnsureComplete(8625);
    }
    if (!this.Story.QuestProgression(8626)) {
      Core.EnsureAccept(8626);
      Core.HuntMonster("junkhoard", "Magpie Junk Heap", "Heaping Freggment", 1);
      Core.HuntMonster("junkhoard", "Junk Golem", "Trashy Freggment", 10);
      Core.HuntMonster("junkhoard", "Magpie", "Stolen Freggment", 8);
      Core.EnsureComplete(8626);
    }
    this.Story.KillQuest(8627, "Dreadspace", "Troblor");
    if (!this.Story.QuestProgression(8628)) {
      Core.EnsureAccept(8628);
      Core.HuntMonster("thirdspell", "Great Solar Elemental", "Fried Freggment", 3);
      Core.HuntMonster("thirdspell", "Sun Flare", "Boiled Freggment", 12);
      Core.HuntMonster("thirdspell", "Solar Incarnation ", "Sun-Cooked Freggment", 1);
      Core.EnsureComplete(8628);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MeateorHunt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
