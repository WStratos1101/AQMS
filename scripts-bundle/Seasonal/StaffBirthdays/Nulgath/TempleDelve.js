// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/Nulgath/TempleDelve.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");

var TempleDelve = globalThis.TempleDelve = class TempleDelve {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get TS() { return __singleton("TempleSiege"); }
  set TS(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (!Core.isSeasonalMapActive("templedelve")) {
      return;
    }
    this.TS.CompleteTempleSiege();
    this.Story.PreLoad(this);
    this.Story.KillQuest(9080, "templedelve", "Overdriven Paladin");
    if (!this.Story.QuestProgression(9081)) {
      Core.EnsureAccept(9081);
      Core.GetMapItems([[11160, 2], [11161, 2]], "templedelve");
      Core.HuntMonster("templedelve", "Doomed Troll", "Infested Troll Hide", 7);
      Core.EnsureComplete(9081);
    }
    if (!this.Story.QuestProgression(9082)) {
      Core.EnsureAccept(9082);
      Core.GetMapItem(11162, 4, "templedelve");
      Core.HuntMonster("templedelve", "Doomed Beast", "Beasts Freed", 6);
      Core.EnsureComplete(9082);
    }
    if (!Core.isCompletedBefore(9083)) {
      Core.EnsureAccept(9083);
      Core.HuntMonster("templedelve", "Delirious Elemental", "Fractured Light Shard", 4);
      Core.HuntMonster("templedelve", "Infested Nation", "Nation Eliminated", 4);
      this.Story.MapItemQuest(9083, "templedelve", 11163);
    }
    this.Story.KillQuest(9084, "templedelve", "Infested Nation");
    this.Story.KillQuest(9085, "templedelve", "Delirious Elemental");
    this.Story.MapItemQuest(9086, "templedelve", 11164, 3);
    this.Story.MapItemQuest(9086, "templedelve", 11165);
    if (!this.Story.QuestProgression(9087)) {
      Core.EnsureAccept(9087);
      Core.GetMapItems([[11166, 1], [11167, 1]], "templedelve");
      Core.HuntMonster("templedelve", "Delirious Elemental", "Elemental Vanquished", 6);
      Core.EnsureComplete(9087);
    }
    if (!this.Story.QuestProgression(9088)) {
      Core.EnsureAccept(9088);
      Core.HuntMonster("templedelve", "Delirious Elemental", "Frenzied Essence", 6);
      Core.HuntMonster("templedelve", "Infested Nation", "Nation Essence", 6);
      Core.EnsureComplete(9088);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9089, "templedelve", "Doomed Fiend");
    this.Story.KillQuest(9134, "siegefortress", "Legion Dreadmarch");
    this.Story.KillQuest(9135, "siegefortress", "Legion Dread Knight");
    this.Story.MapItemQuest(9136, "siegefortress", 11312, 4);
    this.Story.MapItemQuest(9136, "siegefortress", 11313);
    if (!this.Story.QuestProgression(9137)) {
      Core.EnsureAccept(9137);
      Core.HuntMonster("siegefortress", "Legion Dread Knight", "Knight Demolished", 6);
      Core.HuntMonster("siegefortress", "Legion Dreadmarch", "Dreadmarch Demolished", 6);
      Core.EnsureComplete(9137);
    }
    this.Story.KillQuest(9138, "siegefortress", "Shadow Traitor");
    if (!this.Story.QuestProgression(9139)) {
      Core.EnsureAccept(9139);
      Core.GetMapItem(11314, 4, "siegefortress");
      Core.HuntMonster("siegefortress", "Shadow Traitor", "Traitor Subdued", 6);
      Core.EnsureComplete(9139);
    }
    if (!this.Story.QuestProgression(9140)) {
      Core.EnsureAccept(9140);
      Core.GetMapItem(11315, 1, "siegefortress");
      Core.HuntMonster("siegefortress", "Enslaved Elemental", "Light Rune", 8);
      Core.EnsureComplete(9140);
    }
    if (!this.Story.QuestProgression(9141)) {
      Core.EnsureAccept(9141);
      Core.GetMapItem(11316, 2, "siegefortress");
      Core.HuntMonster("siegefortress", "Shadow Traitor", "Traitor Interrogated", 5);
      Core.HuntMonster("siegefortress", "Enslaved Elemental", "Light Strangled", 5);
      Core.EnsureComplete(9141);
    }
    this.Story.KillQuest(9142, "siegefortress", "Enslaved Astero");
    this.Story.KillQuest(9143, "siegefortress", "Dage the Evil");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TempleDelve();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
