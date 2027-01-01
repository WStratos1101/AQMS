// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowSlayerK.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/GiantTaleStory.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");

var ShadowSlayerK = globalThis.ShadowSlayerK = class ShadowSlayerK {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  get GiantTaleStory() { return __singleton("GiantTaleStory"); }
  set GiantTaleStory(_v) {}
  get Scroll() { return __singleton("BuyScrolls"); }
  set Scroll(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.Storyline();
    this.Part2();
  }
  Storyline() {
    if (Core.isCompletedBefore(8835)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Shadowslayer Apprentice Badge", "Dairy Ration", "Grain Ration", "Meat Ration", "Holy Wasabi", "Racing Trophy");
    if (!this.Story.QuestProgression(8829)) {
      Core.EnsureAccept(8829);
      Core.HuntMonster("arcangrove", "Gorillaphant", "Gorillaphant Ear");
      Core.HuntMonster("boxes", "Sneevil", "Sneevil Ear");
      Core.HuntMonster("terrarium", "Dustbunny of Doom", "Dustbunny of Doom Ear");
      Core.HuntMonster("uppercity", "Drow Assassin", "Drow Ear");
      Core.EnsureComplete(8829);
    }
    if (!this.Story.QuestProgression(8830)) {
      Core.EnsureAccept(8830);
      this.Adv.BuyItem("Northpointe", 1085, "Dark Book");
      Core.HuntMonster("Maxius", "Ghoul Minion", "Crimson BoneLord Tome", false);
      Bot.Quests.UpdateQuest(8060);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("backroom", "Book Wyrm", "Book of Monsters Mace", false);
      Core.BuyItem("chronohub", 2024, "Chronomancer\u0027s Opus");
      Core.EnsureComplete(8830);
    }
    this.Story.KillQuest(8831, "newfinale", "Shadow Slayer");
    if (!this.Story.QuestProgression(8832)) {
      Core.EnsureAccept(8832);
      Core.HuntMonster("dragonchallenge", "Greenguard Dragon", "Greenguard Dragon Ribs", false);
      Core.HuntMonster("battlefowl", "ChickenCow", "Chickencow Wings", false);
      Core.HuntMonster("pirates", "Shark Bait", "Shark Bait Fillet", false);
      Core.KillMonster("greenguardwest", "West12", "Up", "Big Bad Boar", "Big Bad Boar Sausage", false);
      Core.HuntMonster("trunk", "GreenGuard Basilisk", "GreenGuard Basilisk Tail", false);
      Core.HuntMonster("Well", "Gell Oh No", "Gell Oh No Jello", false);
      Core.HuntMonster("deathgazer", "Deathgazer", "Deathgazer Takoyaki", false);
      Core.HuntMonster("river", "Kuro", "Kuro Geso Karaage", false);
      Core.EnsureComplete(8832);
    }
    if (!this.Story.QuestProgression(8833)) {
      Core.EnsureAccept(8833);
      Core.BuyItem("embersea", 1100, 1749, 25);
      Core.BuyItem("embersea", 1100, 5572, 25);
      Core.HuntMonster("cleric", "Chaos Dragon", "Medicinal Unguent");
      Core.EnsureComplete(8833);
    }
    if (!this.Story.QuestProgression(8834)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(8834);
      if (!Core.CheckInventory("Tea Cup (Mem)")) {
        this.GiantTaleStory.DoAll();
        while ((!Bot.ShouldStop() && !Core.CheckInventory("Racing Trophy", 100))) {
          Core.ChainComplete(746);
        }
        Core.EnsureAccept(741);
        Core.HuntMonster("table", "Roach", "Gold Roach Leg", 10);
        Core.EnsureComplete(741, 5401);
      }
      Core.HuntMonster("sleuthhound", "Chair", "Rich Tea Leaves");
      Core.HuntMonster("guru", "Wisteria", "Fragrant Wisteria Bloom");
      Core.HuntMonster("hachiko", "Samurai Nopperabo", "Bitter Matcha");
      this.Story.KillQuest(8834, "elemental", "Tree of Destiny", false);
    }
    if (!this.Story.QuestProgression(8835)) {
      if (!Core.CheckInventory("ShadowSlayer\u0027s Apprentice")) {
        Core.HuntMonster("chaosbeast", "Kathool", "Chibi Eldritch Yume", false);
        Core.EnsureAccept(8266);
        this.Daily.EldersBlood();
        if (!Core.CheckInventory("Holy Wasabi")) {
          Core.AddDrop("Holy Wasabi");
          Core.EnsureAccept(1075);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("doomwood", "Doomwood Ectomancer", "Dried Wasabi Powder", 4);
          Core.GetMapItem(428, 1, "lightguard");
          Core.Join("lightguard");
          Core.EnsureComplete(1075);
          Bot.Wait.ForPickup("Holy Wasabi");
        }
        this.Adv.BuyItem("alchemyacademy", 2036, "Sage Tonic", 3);
        this.DD.HazMatSuit();
        Core.HuntMonster("sloth", "Phlegnn", "Unnatural Ooze", 8);
        Core.HuntMonster("beehive", "Killer Queen Bee", "Sleepy Honey");
        Core.EnsureComplete(8266);
        Core.BuyItem("safiria", 2044, "ShadowSlayer\u0027s Apprentice");
      }
      Core.EnsureAccept(8835);
      this.Scroll.BuyScroll(Scrolls.SpiritRend, 30);
      this.Scroll.BuyScroll(Scrolls.Eclipse, 15);
      this.Scroll.BuyScroll(Scrolls.BlessedShard, 30);
      if (!Core.CheckInventory("Meat Ration")) {
        Core.EnsureAccept(8263);
        Core.HuntMonster("cellar", "GreenRat", "Green Mystery Meat", 10, false);
        Core.EnsureComplete(8263);
        Bot.Wait.ForPickup("Meat Ration");
      }
      Core.RegisterQuests(8264);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Grain Ration", 2))) {
        Core.KillMonster("castletunnels", "r5", "Left", "Blood Maggot", "Bundle of Rice", 3, false);
        Bot.Wait.ForPickup("Grain Ration");
      }
      Core.CancelRegisteredQuests();
      if (!Core.CheckInventory("Dairy Ration")) {
        Core.EnsureAccept(8265);
        Core.KillMonster("odokuro", "Boss", "Right", "O-dokuro", "Bone Hurt Juice", 5);
        Core.EnsureComplete(8265);
        Bot.Wait.ForPickup("Dairy Ration");
      }
      Core.EnsureComplete(8835);
    }
  }
  Part2() {
    if (Core.isCompletedBefore(9845)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Dire Wolf", "Ghoul", "Hunter", "Tindalion Hound", "Twisted Hunter"];
    if (!this.Story.QuestProgression(9837)) {
      Core.HuntMonsterQuest(9837, ["badmoon", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9838)) {
      Core.HuntMonsterQuest(9838, ["badmoon", UseableMonsters[1], ClassType.Solo]);
    }
    this.Story.MapItemQuest(9839, "badmoon", Core.FromTo(13445, 13447));
    if (!this.Story.QuestProgression(9840)) {
      Core.EnsureAccept(9840);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("badmoon", "Dire Wolf", "Wolf Pelts", 8);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("badmoon", "Ghoul", "Ghoul Flesh", 8);
      Core.EnsureComplete(9840);
    }
    if (!this.Story.QuestProgression(9841)) {
      Core.HuntMonsterQuest(9841, ["badmoon", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9842)) {
      if (!this.Story.QuestProgression(9842)) {
        Core.EnsureAccept(9842);
        Core.GetMapItem(13448, 3, "badmoon");
        Core.GetMapItem(13449, 1, "badmoon");
        Core.HuntMonster("badmoon", "Ghoul", "Pristine Phalanges", 1);
        Core.EnsureComplete(9842);
      }
    }
    if (!this.Story.QuestProgression(9843)) {
      Core.HuntMonsterQuest(9843, ["badmoon", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9844)) {
      Core.HuntMonsterQuest(9844, ["badmoon", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9845)) {
      Core.HuntMonsterQuest(9845, ["badmoon", UseableMonsters[4], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowSlayerK();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
