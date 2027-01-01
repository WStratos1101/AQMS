// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/Nulgath/TempleSiege.cs
if (typeof Include === "function") Include("CoreStory.js");

var TempleSiege = globalThis.TempleSiege = class TempleSiege {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CompleteTempleSiege();
    Core.SetOptions(false);
  }
  CompleteTempleSiege() {
    if (Core.isCompletedBefore(9067)) {
      return;
    }
    if (!Core.isSeasonalMapActive("templesiege")) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9058)) {
      Core.EnsureAccept(9058);
      Core.GetMapItem(11129, 8, "templesiege");
      Core.HuntMonster("templesiege", "Light Elemental", "Solidified Light", 8);
      Core.EnsureComplete(9058);
    }
    this.Story.KillQuest(9059, "templesiege", "Overdriven Paladin");
    if (!this.Story.QuestProgression(9060)) {
      Core.EnsureAccept(9060);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(75700, 5))) {
        Core.HuntMonster("templesiege", "Overdriven Paladin");
      }
      while ((!Bot.ShouldStop() && !Core.CheckInventory(75701, 5))) {
        Core.HuntMonster("templesiege", "Light Elemental");
      }
      Core.EnsureComplete(9060);
    }
    this.Story.MapItemQuest(9061, "templesiege", [11130, 11131, 11132]);
    if (!this.Story.QuestProgression(9062)) {
      Core.EnsureAccept(9062);
      Core.HuntMonster("templesiege", "Overdriven Paladin", "Engraved Vambrace", 3);
      Core.HuntMonster("templesiege", "Light Elemental", "Elemental Bracelet", 3);
      Core.EnsureComplete(9062);
    }
    this.Story.MapItemQuest(9063, "templesiege", 11133, 6);
    this.Story.MapItemQuest(9063, "templesiege", 11134);
    this.Story.KillQuest(9064, "templesiege", "Doomed Beast");
    this.Story.KillQuest(9065, "templesiege", "Doomed Troll");
    if (!this.Story.QuestProgression(9066)) {
      Core.EnsureAccept(9066);
      Core.HuntMonster("templesiege", "Doomed Troll", "Troll Tusks", 6);
      Core.HuntMonster("templesiege", "Doomed Beast", "Beast Eyes", 6);
      Core.EnsureComplete(9066);
    }
    this.Story.KillQuest(9067, "templesiege", "Doomed Oblivion");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TempleSiege();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
