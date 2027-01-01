// Transpiled by AQMS Roslyn AST Transpiler from Story/Shinkansen.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var Shinkansen = globalThis.Shinkansen = class Shinkansen {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(8124)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8116)) {
      Core.EnsureAccept(8116);
      Core.GetMapItem(8496, 3, "Shinkansen");
      Core.HuntMonster("shinkansen", "Temptation 1", "Temptations Kicked", 3);
      Core.EnsureComplete(8116);
    }
    this.Story.KillQuest(8117, "Shinkansen", "Trash Pile");
    this.Story.KillQuest(8118, "Shinkansen", "Civilian");
    if (!this.Story.QuestProgression(8119)) {
      if (!Core.CheckInventory("Shinkansen Tickets", 2)) {
        Core.AddDrop("Shinkansen Tickets");
        Core.RegisterQuests(8118);
        while (!Core.CheckInventory("Credits", 8)) {
          Core.HuntMonster("Shinkansen", "Civilian", "Credits \u0022Donated\u0022", 4);
        }
        Core.CancelRegisteredQuests();
        Core.ChainComplete(8120);
        Bot.Wait.ForPickup("Shinkansen Tickets");
      }
      Core.ChainComplete(8119);
    }
    this.Story.KillQuest(8121, "Shinkansen", "Crystallis Soldier");
    this.Story.KillQuest(8122, "Shinkansen", "Crystallis Soldier");
    if (!this.Story.QuestProgression(8123)) {
      Core.EnsureAccept(8123);
      Core.HuntMonster("shinkansen", "Saint Apa", "Saint Apa Defeated", 1);
      Core.HuntMonster("shinkansen", "Saint Eta", "Saint Eta Defeated", 1);
      Core.EnsureComplete(8123);
    }
    this.Story.KillQuest(8124, "Shinkansen", "Crystallis Soldier");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Shinkansen();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
