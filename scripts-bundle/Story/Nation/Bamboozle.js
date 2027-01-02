// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/Bamboozle.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var Bamboozle = globalThis.Bamboozle = class Bamboozle {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Under() { return __singleton("BattleUnder"); }
  set Under(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BamboozleQuest();
    Core.SetOptions(false);
  }
  BamboozleQuest() {
    if (Core.isCompletedBefore(7292)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Floozer", "Ice Diamond", "Dark Bloodstone", "Songstone", "Butterfly Sapphire", "Understone", "Rainbow Moonstone", "Time Quartz");
    if (!this.Story.QuestProgression(7277)) {
      Bot.Quests.UpdateQuest(976);
      Core.EnsureAccept(7277);
      Core.KillMonster("wanders", "r2", "Down", "Kalestri Worshiper", "Star of the Sandsea");
      Core.EnsureComplete(7277);
    }
    if (!this.Story.QuestProgression(7278)) {
      Core.EnsureAccept(7278);
      Core.AddDrop("Ice Diamond");
      if (!Core.CheckInventory("Ice Diamond")) {
        Core.EnsureAccept(7279);
        Core.KillMonster("kingcoal", "r1", "Left", "*", "Frozen Coal", 10, false);
        Core.EnsureComplete(7279);
        Bot.Wait.ForPickup("Ice Diamond");
      }
      Core.EnsureComplete(7278);
    }
    if (!this.Story.QuestProgression(7280)) {
      if (!Core.CheckInventory("Dark Bloodstone")) {
        Core.EnsureAcceptmultiple([7280, 7281]);
        Core.HuntMonster("safiria", "Blood Maggot", "Blood Gem", 10);
        Core.EnsureComplete(7281);
        Bot.Wait.ForPickup("Dark Bloodstone");
      }
      Core.EnsureComplete(7280);
    }
    this.Story.KillQuest(7282, "brightfall", "Painadin Overlord", false);
    this.Story.KillQuest(7283, "timevoid", "Unending Avatar", false);
    this.Story.MapItemQuest(7284, "downward", 6908, false);
    if (!this.Story.QuestProgression(7285)) {
      if (!Core.CheckInventory("Songstone")) {
        Core.EnsureAcceptmultiple([7285, 7297]);
        Core.GetMapItem(6909, 15, "mythsong");
        Core.EnsureComplete(7297);
        Bot.Wait.ForPickup("Songstone");
      }
      Core.EnsureComplete(7285);
    }
    if (!this.Story.QuestProgression(7286)) {
      Core.EnsureAccept(7286);
      if (!Core.CheckInventory("Butterfly Sapphire")) {
        Core.EnsureAccept(7287);
        Core.HuntMonster("bloodtusk", "Trollola Plant", "Butterfly Bloom", 15);
        Core.EnsureComplete(7287);
        Bot.Wait.ForPickup("Butterfly Sapphire");
      }
      Core.EnsureComplete(7286);
    }
    if (!this.Story.QuestProgression(7288)) {
      if (!Core.CheckInventory("Understone")) {
        Bot.Quests.UpdateQuest(935);
        this.Under.Understone();
        Bot.Wait.ForPickup("Understone");
        Core.ChainComplete(7288);
      }
    }
    if ((!this.Story.QuestProgression(7290) || !Core.CheckInventory("Floozer"))) {
      Core.EnsureAccept(7290);
      if (!Core.CheckInventory("Rainbow Moonstone")) {
        Core.EnsureAccept(7291);
        Core.HuntMonster("earthstorm", "Sapphire Golem", "Chip of Sapphire");
        Core.HuntMonster("earthstorm", "Ruby Golem", "Chip of Ruby");
        Core.HuntMonster("earthstorm", "Emerald Golem", "Chip of Emerald");
        Core.HuntMonster("earthstorm", "Diamond Golem", "Chip of Diamond");
        Core.EnsureComplete(7291);
        Bot.Wait.ForPickup("Rainbow Moonstone");
      }
      Core.EnsureComplete(7290);
      Bot.Wait.ForPickup("Floozer");
    }
    this.Story.MapItemQuest(7292, "thespan", 6910);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Bamboozle();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
