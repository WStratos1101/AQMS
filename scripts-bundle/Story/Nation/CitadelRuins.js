// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/CitadelRuins.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var CitadelRuins = globalThis.CitadelRuins = class CitadelRuins {
  constructor() {
    this.rewards = ["Purified Claymore of Destiny", "Good Iron Wing 1", "Spinal Tap of Retribution", "Purified Claw of Nulgath", "Mage\u0027s Gratitude"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.Farm.Experience(30);
    this.Farm.GoodREP();
    this.MurrysQuests();
    this.PolishsQuestsTercessuinotlim();
    this.PolishsQuestsCitadelRuins();
    this.CutieMakaisQuest();
    this.CasparillasQuests();
  }
  CasparillasQuests() {
    if (Core.isCompletedBefore(6682)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6669, "forest", "Boss Zardman");
    this.Story.KillQuest(6671, "bludrut2", "Shadow Creeper");
    this.Story.KillQuest(6672, "marsh2", "Thrax Ironhide");
    this.Story.KillQuest(6673, "sleuthhound", "Harmoire");
    this.Story.KillQuest(6674, "noobshire", "Kittarian Mouse Eater");
    if (!this.Story.QuestProgression(6675)) {
      Bot.Quests.UpdateQuest(3008);
      Core.EnsureAccept(6675);
      Core.HuntMonsterMapID("doomvault", 21, "Your Princess is Not in This Castle");
      Core.EnsureComplete(6675);
    }
    this.Story.KillQuest(6676, "beachparty", "Sun Flare");
    this.Story.KillQuest(6677, "marsh", "Dreadspider");
    this.Story.KillQuest(6678, "iceplane", "Enfield");
    this.Story.KillQuest(6679, "lair", "Red Dragon");
    this.Story.KillQuest(6680, "ledgermayne", "Ledgermayne");
    this.Story.KillQuest(6681, "palace", "Invisible");
    Core.AddDrop("Elite Void Sword Pet");
    if (!this.Story.QuestProgression(6682)) {
      Core.EnsureAccept(6682);
      Core.KillArchFiendDragonLord("Twisted Armor Piece", 3);
      Core.EnsureComplete(6682);
    }
  }
  CutieMakaisQuest() {
    if (Core.isCompletedBefore(4325)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(4312)) {
      Core.EnsureAccept(4312);
      Core.GetMapItem(3485, 1, "drearia");
      Core.HuntMonster("drearia", "Dark Makai", "Dark Makai Notes", 1);
      Core.HuntMonster("drearia", "Evil Elemental", "Evil Elemental Notes", 1);
      Core.HuntMonster("drearia", "Green Rat", "Green Rat Notes", 1);
      Core.EnsureComplete(4312);
    }
    this.Story.KillQuest(4313, "drearia", "Dark Makai");
    if (!this.Story.QuestProgression(4314)) {
      Core.EnsureAccept(4314);
      Core.GetMapItem(3466, 1, "drearia");
      Core.HuntMonster("drearia", "Green Rat", "Front Door Key", 1);
      Core.EnsureComplete(4314);
    }
    if (!this.Story.QuestProgression(4315)) {
      Core.EnsureAccept(4315);
      Core.GetMapItem(3467, 1, "drearia");
      Core.HuntMonster("drearia", "Green Rat", "Defeated Varmint", 3);
      Core.EnsureComplete(4315);
    }
    this.Story.MapItemQuest(4316, "drearia", 3468);
    this.Story.MapItemQuest(4317, "swordhavenpink", 3469);
    if (!this.Story.QuestProgression(4318)) {
      Core.EnsureAccept(4318);
      Core.GetMapItem(3486, 5, "swordhavenpink");
      Core.HuntMonster("swordhavenpink", "Pink Slime", "Squished Pink Slime", 8);
      Core.EnsureComplete(4318);
    }
    this.Story.KillQuest(4319, "sewerpink", "Pink Rat");
    this.Story.KillQuest(4320, "sewerpink", "Cutie Grumbley");
    if (!this.Story.QuestProgression(4321)) {
      Core.EnsureAccept(4321);
      Core.GetMapItem(3470, 1, "pinewoodpink");
      Core.HuntMonster("pinewoodpink", "Pink Grizzly", "Pink Teddy Bear", 5);
      Core.EnsureComplete(4321);
    }
    if (!this.Story.QuestProgression(4322)) {
      Core.EnsureAccept(4322);
      Core.GetMapItem(3471, 5, "pinewoodpink");
      Core.HuntMonster("pinewoodpink", "Pink Shell Turtle", "Bows", 5);
      Core.EnsureComplete(4322);
    }
    this.Story.KillQuest(4323, "pinewoodpink", "Sparkletooth");
    this.Story.MapItemQuest(4324, "Citadel", 3472);
    this.Story.KillQuest(4325, "pinewoodpink", "Pink Grizzly");
  }
  MurrysQuests() {
    if (Core.isCompletedBefore(182)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(144, "Citadel", "Inquisitor Guard");
    this.Story.KillQuest(145, "Citadel", "Crusader");
    this.Story.KillQuest(146, "Citadel", "Inquisitor Captain");
    this.Story.KillQuest(147, "Citadel", "Burning Witch");
    this.Story.KillQuest(148, "Citadel", "Inquisitor Guard");
    this.Story.KillQuest(149, "Citadel", "Inquisitor Guard", false);
    this.Story.KillQuest(181, "Citadel", "Belrot The Fiend");
    if (!this.Story.QuestProgression(182)) {
      Core.EnsureAccept(182);
      Core.HuntMonster("Citadel", "Grand Inquisitor", "Ring of Evil Intent");
      Core.EnsureComplete(182);
    }
  }
  PolishsQuestsTercessuinotlim() {
    if (Core.isCompletedBefore(668)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Unidentified 9", "Unidentified 28", "Dark Crystal Shard", "Claw of Nulgath", "Relic of Chaos");
    this.Nation.TheAssistant("Unidentified 9");
    this.Story.KillQuest(560, "underworld", "Undead Bruiser", false);
    this.Nation.Supplies("Dark Crystal Shard", 5);
    this.Nation.TheAssistant("Unidentified 28");
    this.Story.KillQuest(585, "Tercessuinotlim", "Legion Fenrir");
    if (!Core.CheckInventory("Purified Claw of Nulgath")) {
      Core.AddDrop("Purified Claw of Nulgath");
      Core.EnsureAccept(668);
      this.Nation.FarmTaintedGem(7);
      this.Nation.Supplies("Claw of Nulgath");
      Core.ResetQuest(7551);
      Core.DarkMakaiItem("Dark Makai Sigil");
      Core.EnsureComplete(668);
    }
  }
  PolishsQuestsCitadelRuins() {
    if (Core.isCompletedBefore(6182)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Mage\u0027s Gratitude");
    if (!this.Story.QuestProgression(6172)) {
      Core.EnsureAccept(6172);
      Core.GetMapItem(5592, 1, "citadelruins");
      Core.HuntMonster("citadelruins", "Mana Sprites", "Siphoned Mana", 8);
      Core.EnsureComplete(6172);
    }
    this.Story.MapItemQuest(6173, "citadelruins", 5602);
    if (!this.Story.QuestProgression(6174)) {
      Core.EnsureAccept(6174);
      Core.HuntMonster("citadelruins", "Inquisitor Hobo", "Inquisitor Hobos Defeated", 8);
      Core.HuntMonster("citadelruins", "Inquisitor Hobo", "Inquisitors\u0027 Manifesto", 5);
      Core.EnsureComplete(6174);
    }
    if (!this.Story.QuestProgression(6175)) {
      Core.EnsureAccept(6175);
      Core.GetMapItem(5593, 5, "citadelruins");
      Core.HuntMonster("citadelruins", "Inquisitor Hobo", "Clue Found", 1);
      Core.EnsureComplete(6175);
    }
    Core.Sleep(2500);
    if (!this.Story.QuestProgression(6176)) {
      Core.EnsureAccept(6176);
      Core.HuntMonster("citadelruins", "Inquisitor Heavy", "Heavies Beat Down", 2);
      Core.HuntMonster("citadelruins", "Inquisitor Heavy", "Citadel Key");
      this.Story.MapItemQuest(6176, "citadelruins", 5603);
    }
    if (!this.Story.QuestProgression(6177)) {
      Core.EnsureAccept(6177);
      Core.GetMapItems([[5594, 1], [5595, 1], [5596, 1]], "citadelruins");
      Core.HuntMonster("citadelruins", "Inquisitor Hobo", "Inquisitors Defeated", 6);
      Core.EnsureComplete(6177);
    }
    if (!this.Story.QuestProgression(6178)) {
      Core.EnsureAccept(6178);
      Core.GetMapItem(5597, 1, "citadelruins");
      Core.HuntMonster("citadelruins", "Mana Sprites", "Siphoned Mana", 8);
      Core.EnsureComplete(6178);
    }
    this.Story.MapItemQuest(6179, "citadelruins", 5598);
    if (!this.Story.QuestProgression(6180)) {
      Core.EnsureAccept(6180);
      Core.GetMapItems([[5599, 1], [5600, 1], [5601, 1]], "citadelruins");
      Core.HuntMonster("citadelruins", "Inquisitor Hobo", "Missing Parts", 6);
      Core.EnsureComplete(6180);
    }
    this.Story.KillQuest(6181, "citadelruins", "Grand Inquisitor Murry");
    this.Story.KillQuest(6182, "citadelruins", "Enn\u0027tr\u00F6py");
    Core.ToBank(this.rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CitadelRuins();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
