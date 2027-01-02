// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/MartialArtist.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var MartialArtist = globalThis.MartialArtist = class MartialArtist {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetMartialArtist();
    Core.SetOptions(false);
  }
  GetMartialArtist(rankUpClass = true) {
    if (Core.CheckInventory("Martial Artist")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Martial Artist");
      }
      return;
    }
    Core.AddDrop("Martial Artist");
    Core.AddDrop(88662, 88661, 88660);
    if (!Core.CheckInventory("Martial Artist")) {
      this.Farm.Experience(65);
      Core.ChainComplete(9922);
      if (!this.Story.QuestProgression(9923)) {
        Core.Logger("Quest is required, we\u0027ll stack mats via \u0022Deathly Slow Start [9933]\u0022 After");
        Core.EnsureAccept(9923);
        Core.HuntMonster("nexus", "Frogzard", "Frogzard Defeated", 500, false);
        Core.HuntMonster("arcangrove", "Gorillaphant", "Gorillaphant Defeated", 500, false);
        Core.HuntMonster("etherwardes", "Water Dragon Warrior", "Dragon Defeated", 500, false);
        Core.EnsureComplete(9923);
      }
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept((Core.IsMember ? 9911 : 9902));
      Core.HuntMonster("dreadfight", "SUPER Dreadhaven General", "Dreadhaven General\u0027s Soul Fragment", (Core.IsMember ? 200 : 400), false);
      Bot.Quests.UpdateQuest(9607);
      Core.HuntMonster("hakuwar", "Zakhvatchik", "Zakhvatchik\u0027s Soul Fragment", (Core.IsMember ? 200 : 400), false);
      Core.HuntMonster("towerofdoom5", "Creel", "Creel\u0027s Soul Fragment", (Core.IsMember ? 200 : 400), false);
      Core.EnsureCompleteMulti((Core.IsMember ? 9911 : 9902));
      for (const i of __iter([88662, 88661, 88660])) {
        Bot.Wait.ForPickup(i);
      }
      Core.ChainComplete(9933);
      for (const Q of __iter(Core.FromTo(9924, 9927))) {
        Core.ChainComplete(Q);
      }
    }
    if (!this.Story.QuestProgression(9928)) {
      this.Story.KillQuest(9928, "hakuvillage", "The Master");
      Bot.Wait.ForQuestComplete(9928);
    }
    Core.BuyItem("hakuvillage", 2490, "Martial Artist");
    Bot.Wait.ForPickup("Martial Artist");
    if (rankUpClass) {
      this.Adv.RankUpClass("Martial Artist");
    }
  }
  GoldFarm(Gold = 100000000) {
    if ((Bot.Player.Gold() >= Gold)) {
      return;
    }
    while ((!Bot.ShouldStop() && (Bot.Player.Gold() <= Gold))) {
      Core.HuntMonsterQuest(9933, ["dreadfight", "SUPER Dreadhaven General", ClassType.Solo], ["hakuwar", "Zakhvatchik", ClassType.Solo], ["towerofdoom5", "Creel", ClassType.Solo]);
      Bot.Wait.ForQuestComplete(9933);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MartialArtist();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
