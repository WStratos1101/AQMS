// Transpiled by AQMS Roslyn AST Transpiler from Story/TitanAttack.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var TitanAttackStory = globalThis.TitanAttackStory = class TitanAttackStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    if (Core.isCompletedBefore(8777)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8759, "titanattack", [10345, 10346, 10347, 10348, 10349]);
    if (!this.Story.QuestProgression(8760)) {
      Core.EnsureAccept(8760);
      Core.HuntMonster("titanattack", "Corrosive Crawler", "Crawler Chitin", 5);
      Core.HuntMonster("titanattack", "Chaorrupted Bandit", "Pilfered Potion", 5);
      Core.EnsureComplete(8760);
    }
    this.Story.KillQuest(8761, "titanattack", "Supply Caravan");
    if (!this.Story.QuestProgression(8762)) {
      Core.EnsureAccept(8762);
      Core.HuntMonster("titanattack", "Chaos Wyvern", "Game Ration", 10);
      Core.HuntMonster("titanattack", "Corrosive Crawler", "Insect Ration", 10);
      Core.EnsureComplete(8762);
    }
    if (!this.Story.QuestProgression(8763)) {
      Core.EnsureAccept(8763);
      Core.HuntMonster("titanattack", "Chaorrupted Bandit", "Bandit Beaten", 6);
      Core.HuntMonster("titanattack", "AntiTitan Corps", "Corps Questioned", 6);
      Core.EnsureComplete(8763);
    }
    if (!this.Story.QuestProgression(8764)) {
      this.Story.MapItemQuest(8764, "titanattack", 10350, 3);
      Core.HuntMonster("titanattack", "Supply Caravan", "Building Brick", 15);
      Core.HuntMonster("titanattack", "Corrosive Crawler", "Chitin Coating", 8);
      Core.HuntMonster("titanattack", "Chaos Dweller", "Adhesive Saliva", 7);
      Core.EnsureComplete(8764);
    }
    this.Story.KillQuest(8765, "titanattack", "AntiTitan Corps");
    if (!this.Story.QuestProgression(8766)) {
      Core.EnsureAccept(8766);
      Core.GetMapItem(10351, 8, "titanattack");
      Core.HuntMonster("titanattack", "Corrosive Crawler", "Sharp Stinger", 8);
      Core.HuntMonster("titanattack", "Supply Caravan", "Battle Wire", 8);
      Core.EnsureComplete(8766);
    }
    if (!this.Story.QuestProgression(8767)) {
      Core.EnsureAccept(8767);
      Core.HuntMonster("titanattack", "Supply Caravan", "Shine Powder", 5);
      Core.HuntMonster("titanattack", "Supply Caravan", "Explosive Casing", 10);
      Core.HuntMonster("titanattack", "Chaotic Beholder", "Smoke Sac", 5);
      Core.EnsureComplete(8767);
    }
    this.Story.KillQuest(8768, "titanattack", "Corrosive Crawler");
    if (!this.Story.QuestProgression(8769)) {
      Core.EnsureAccept(8769);
      Core.HuntMonster("titanattack", "Supply Caravan", "Food Crate", 5);
      Core.HuntMonster("titanattack", "Supply Caravan", "Medicine Vial", 15);
      Core.HuntMonster("titanattack", "Chaorrupted Bandit", "Bandit Blade", 15);
      Core.EnsureComplete(8769);
    }
    this.Story.MapItemQuest(8770, "titanattack", 10352);
    this.Story.KillQuest(8771, "titanattack", "Titanic Vindicator");
    if (!this.Story.QuestProgression(8772)) {
      Core.EnsureAccept(8772);
      Core.HuntMonster("titanattack", "Titanic Paladin", "Titanic Paladin Felled", 1);
      Core.HuntMonster("titanattack", "Titanic DoomKnight", "Titanic DoomKnight Felled", 1);
      Core.EnsureComplete(8772);
    }
    this.Story.KillQuest(8773, "titanstrike", "Titanic Paladin");
    this.Story.KillQuest(8774, "titanstrike", "Titanic DoomKnight");
    this.Story.KillQuest(8775, "titanstrike", "Titanic Destroyer");
    Core.AddDrop("Heroic Titan\u0027s Greatsword");
    if (!this.Story.QuestProgression(8776)) {
      Core.EnsureAccept(8776);
      Core.HuntMonster("titanstrike", "Titanic Paladin", "Paladin Punished", 1);
      Core.HuntMonster("titanstrike", "Titanic DoomKnight", "Doomknight Decimated", 1);
      Core.HuntMonster("titanstrike", "Titanic Destroyer", "Destroyer Destroyed", 1);
      Core.EnsureComplete(8776);
    }
    this.Adv.EnhanceItem("Heroic Titan\u0027s Greatsword", EnhancementType.Lucky, CapeSpecial.None, HelmSpecial.None, WeaponSpecial.Spiral_Carve);
    this.Story.KillQuest(8777, "titandrakath", "Titan Drakath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TitanAttackStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
