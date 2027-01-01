// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/Necromance.cs
if (typeof Include === "function") Include("CoreStory.js");

var Necromance = globalThis.Necromance = class Necromance {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CompleteStory();
    Core.SetOptions(false);
  }
  CompleteStory() {
    if (Core.isCompletedBefore(4068)) {
      return;
    }
    if (!Core.isSeasonalMapActive("necromance")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(4039, "necromance", 3151);
    this.Story.MapItemQuest(4040, "love", 3152, 12);
    this.Story.KillQuest(4040, "love", ["Love Shrub", "Huggy-Bear"]);
    this.Story.KillQuest(4041, "judgement", "Raven");
    this.Story.KillQuest(4042, "pines", "LeatherWing");
    this.Story.KillQuest(4043, "farm", "Scarecrow");
    this.Story.KillQuest(4044, "darkoviaforest", "Blood Maggot");
    this.Story.KillQuest(4045, "beleensdream", "Disgruntled DoomKitten");
    this.Story.KillQuest(4046, "timevoid", "Time-Travel Fairy");
    this.Story.KillQuest(4047, "giant", "Red Ant");
    this.Story.KillQuest(4048, "battleoff", "Evil Moglin");
    this.Story.KillQuest(4049, "earthstorm", "Amethite");
    if (!this.Story.QuestProgression(4050)) {
      Core.EnsureAccept(4050);
      Core.HuntMonster("willowcreek", "Snail", "Iodized Salt", 3);
      Core.HuntMonster("waterstorm", "Deep Dweller", "Sea Salt");
      Core.EnsureComplete(4050);
    }
    this.Story.KillQuest(4051, "manor", "Bird of Paradise");
    this.Story.KillQuest(4052, "junkyard", "Tsukumo-Gami");
    this.Story.KillQuest(4053, "darkoviagrave", "Albino Bat");
    if (!this.Story.QuestProgression(4065)) {
      Core.EnsureAccept(4065);
      while (!Core.CheckInventory("Presents for Nastasia", 13)) {
        Core.EnsureAccept(4053);
        Core.HuntMonster("darkoviagrave", "Albino Bat", "Perfect Pet Bat");
        Core.EnsureComplete(4053);
        Bot.Wait.ForPickup("Presents for Nastasia");
      }
      Core.EnsureComplete(4065);
    }
    this.Story.KillQuest(4066, "love", "Forlorn Love");
    this.Story.KillQuest(4067, "necromance", "Nastasia");
    this.Story.KillQuest(4068, "necromance", "Nastasia");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Necromance();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
