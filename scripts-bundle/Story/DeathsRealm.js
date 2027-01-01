// Transpiled by AQMS Roslyn AST Transpiler from Story/DeathsRealm.cs
if (typeof Include === "function") Include("CoreStory.js");

var DeathsRealm = globalThis.DeathsRealm = class DeathsRealm {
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
    if (Core.isCompletedBefore(2430)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(2421, "swordhavenundead", "Skeletal Soldier");
    if (!this.Story.QuestProgression(2422)) {
      Core.EnsureAccept(2422);
      Core.KillMonster("river", "Field1", "Left", "*", "Shiny Pearls", 7);
      Core.KillMonster("lair", "Hole", "Left", "*", "Dragon Claws", 4);
      Core.KillMonster("citadel", "m6", "Left", "*", "Tasty Cakes", 3);
      Core.HuntMonster("boxes", "Sneeviltron", "Massive Sneevil Box");
      Core.KillMonster("orecavern", "r2", "Left", "*", "Bag of Silver", 7);
      Core.HuntMonster("creatures", "Red Bird", "Red Herring");
      Core.EnsureComplete(2422);
    }
    if (!this.Story.QuestProgression(2423)) {
      Core.Logger("You need to get 5 kills in /doomarena or /bludrutbrawl for [2423] \u0022Death-dealing Blows\u0022 quest, run the script again when you\u0027ve completed the quest.");
      return;
    }
    this.Story.KillQuest(2424, "deathsrealm", "Undead Mage");
    if (!this.Story.QuestProgression(2425)) {
      Core.EnsureAccept(2425);
      Core.GetMapItem(1485, 1, "deathsrealm");
      Core.HuntMonster("deathsrealm", "Undead Mage", "Underworld Creature Slain", 10);
      Core.EnsureComplete(2425);
    }
    this.Story.MapItemQuest(2426, "trainers", 1491, false);
    this.Story.KillQuest(2427, "elemental", "Mana Imp");
    this.Story.MapItemQuest(2428, "deathsrealm", [1487, 1488, 1489]);
    this.Story.MapItemQuest(2429, "deathsrealm", 1490);
    if (!Core.isCompletedBefore(2430)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(2430, "deathsrealm", "Death Alive");
      Core.EquipClass(ClassType.Farm);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeathsRealm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
