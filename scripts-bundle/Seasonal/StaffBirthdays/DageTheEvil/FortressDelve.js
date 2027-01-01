// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/FortressDelve.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleDelve.js");

var FortressDelve = globalThis.FortressDelve = class FortressDelve {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get TD() { return __singleton("TempleDelve"); }
  set TD(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoStory();
    Core.SetOptions(false);
  }
  DoStory() {
    this.TD.Storyline();
    if (Core.isCompletedBefore(9169)) {
      return;
    }
    if (!Core.isSeasonalMapActive("fortressdelve")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(9160, "fortressdelve", "Doom Worm");
    this.Story.MapItemQuest(9161, "fortressdelve", 11345);
    this.Story.MapItemQuest(9161, "fortressdelve", 11346, 2);
    this.Story.MapItemQuest(9161, "fortressdelve", 11347, 3);
    if (!this.Story.QuestProgression(9162)) {
      Core.EnsureAccept(9162);
      Core.GetMapItem(11348, 1, "fortressdelve");
      Core.HuntMonster("fortressdelve", "Doomed Beast", "Beast\u0027s Vein", 7);
      Core.EnsureComplete(9162);
    }
    if (!this.Story.QuestProgression(9163)) {
      Core.EnsureAccept(9163);
      Core.GetMapItem(11349, 1, "fortressdelve");
      Core.HuntMonster("fortressdelve", "Doom Worm", "Worm Disintegrated", 6);
      Core.EnsureComplete(9163);
    }
    if (!this.Story.QuestProgression(9164)) {
      Core.EnsureAccept(9164);
      Core.GetMapItem(11350, 1, "fortressdelve");
      Core.HuntMonster("fortressdelve", "Legion Dreadmarch", "Dreadmarch Armor Scraps", 6);
      Core.EnsureComplete(9164);
    }
    if (!this.Story.QuestProgression(9165)) {
      Core.EnsureAccept(9165);
      Core.GetMapItem(11351, 1, "fortressdelve");
      Core.HuntMonster("fortressdelve", "Delirious Elemental", "Elemental Rune", 7);
      Core.EnsureComplete(9165);
    }
    if (!this.Story.QuestProgression(9166)) {
      Core.EnsureAccept(9166);
      Core.GetMapItem(11352, 1, "fortressdelve");
      Core.HuntMonster("fortressdelve", "Enlightened Shadow", "Glowing Armor Scrap", 7);
      Core.EnsureComplete(9166);
    }
    if (!this.Story.QuestProgression(9167)) {
      Core.EnsureAccept(9167);
      Core.GetMapItem(11353, 1, "fortressdelve");
      Core.HuntMonster("fortressdelve", "Legion Dreadmarch", "Dreadmarch Badge", 8);
      Core.EnsureComplete(9167);
    }
    if (!this.Story.QuestProgression(9168)) {
      Core.EnsureAccept(9168);
      Core.HuntMonster("fortressdelve", "Enlightened Shadow", "Light Vein", 6);
      Core.HuntMonster("fortressdelve", "Delirious Elemental", "Elemental Shard", 6);
      Core.EnsureComplete(9168);
    }
    this.Story.KillQuest(9169, "fortressdelve", "Astero");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FortressDelve();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
