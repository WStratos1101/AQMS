// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/YokaiHunt.cs
if (typeof Include === "function") Include("CoreStory.js");

var YokaiHunt = globalThis.YokaiHunt = class YokaiHunt {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.AiNoMiko();
    this.YueHuang();
    this.BaoyuLin();
    this.AiNoMiko2();
    this.ShiWaLam();
  }
  AiNoMiko() {
    if ((Core.isCompletedBefore(7941) || !Core.isSeasonalMapActive("yokaihunt"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7936, "yokaihunt", "Ox Nopperabo");
    this.Story.KillQuest(7937, "yokaihunt", "Golden Ox Guard");
    this.Story.MapItemQuest(7938, "yokaihunt", 8133);
    this.Story.KillQuest(7938, "yokaihunt", "Golden Ox Guard");
    this.Story.KillQuest(7939, "yokaihunt", "Golden Ox Guard");
    this.Story.KillQuest(7940, "yokaihunt", "Ox Yokai Spirit");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7941, "yokaihunt", "Etokoun");
  }
  YueHuang() {
    if ((Core.isCompletedBefore(9098) || !Core.isSeasonalMapActive("yokaihunt"))) {
      return;
    }
    this.AiNoMiko();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9092)) {
      Core.EnsureAccept(9092);
      Core.HuntMonster("natatorium", "Anglerfish", "Angler Oil", 7);
      Core.HuntMonster("natatorium", "Merdraconian", "Draconian Oil", 7);
      Core.EnsureComplete(9092);
    }
    if (!this.Story.QuestProgression(9093)) {
      Core.EnsureAccept(9093);
      Core.KillMonster("wanders", "r5", "Left", "Lotus Spider", "Lotus Seeds", 10, false);
      Core.HuntMonster("battlefowl", "ChickenCow", "Chickencow Egg", 3, false);
      Core.EnsureComplete(9093);
    }
    if (!this.Story.QuestProgression(9094)) {
      Core.EnsureAccept(9094);
      Core.HuntMonster("guardiantree", "Blossoming Treeant", "Fresh Blossoms", 8);
      Core.HuntMonster("guardiantree", "Seed Spitter", "Fresh Seeds", 8);
      Core.EnsureComplete(9094);
    }
    if (!this.Story.QuestProgression(9095)) {
      Core.EnsureAccept(9095);
      Core.HuntMonster("beachparty", "Water Elemental", "Sparkling Water", 9);
      Core.HuntMonster("beachparty", "Boiling Elemental", "Boiling Water", 9);
      Core.EnsureComplete(9095);
    }
    if (!this.Story.QuestProgression(9096)) {
      Core.EnsureAccept(9096);
      Core.HuntMonster("safiria", "Albino Bat ", "White Bat", 10);
      Core.HuntMonster("safiria", "Chaos Lycan", "Violet Wolf", 10);
      Core.EnsureComplete(9096);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9097, "yokaihunt", "Etokoun");
    this.Story.KillQuest(9098, "yokaihunt", "Elixir Etokoun");
  }
  BaoyuLin() {
    if ((Core.isCompletedBefore(9575) || !Core.isSeasonalMapActive("yokaihunt"))) {
      return;
    }
    this.YueHuang();
    this.Story.PreLoad(this);
    this.Story.KillQuest(9571, "zhu", "Plum Treeant");
    if (!this.Story.QuestProgression(9572)) {
      Core.EnsureAccept(9572);
      Core.HuntMonster("shipwreck", "Gilded Merdraconian", "Merdraconian Coins", 15);
      Core.HuntMonster("shipwreck", "Lobthulhu", "Lobthulu\u0027s Gold Bar", 1);
      Core.EnsureComplete(9572);
    }
    this.Story.KillQuest(9573, "burningbeach", "Lava Guardian");
    this.Story.KillQuest(9574, "ashfallcamp", "Smoldur");
    this.Story.KillQuest(9575, "yokaihunt", "Mutou Hong");
  }
  AiNoMiko2() {
    if ((Core.isCompletedBefore(10060) || !Core.isSeasonalMapActive("yokaihunt"))) {
      return;
    }
    this.BaoyuLin();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Ox Nopperabo", "Golden Ox Guard", "Ox Yokai Spirit", "Etokoun", "Elixir Etokoun", "Mutou Hong", "Zhenzhu Sh\u00E9"];
    if (!this.Story.QuestProgression(10056)) {
      Core.EnsureAccept(10056);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("yokairiver", "Kappa Ninja", "Kappa Spirits", 8);
      Core.HuntMonster("yokairiver", "Funa-yurei", "Funa-Yurei Powder", 8);
      Core.EnsureComplete(10056);
    }
    if (!this.Story.QuestProgression(10057)) {
      Core.HuntMonsterQuest(10057, ["yokaihunt", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10058)) {
      Core.HuntMonsterQuest(10058, ["hakuvillage", "Mountain Oni", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10059)) {
      Core.HuntMonsterQuest(10059, ["shogunwar", "Shadow Samurai", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10060)) {
      Core.HuntMonsterQuest(10060, ["yokaihunt", UseableMonsters[6], ClassType.Solo]);
    }
  }
  ShiWaLam() {
    if ((Core.isCompletedBefore(10590) || !Core.isSeasonalMapActive("yokaihunt"))) {
      return;
    }
    this.AiNoMiko2();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(10586)) {
      Core.HuntMonsterQuest(10586, ["yokaiwar", "Samurai Nopperabo", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10587)) {
      Core.HuntMonsterQuest(10587, ["shogunwar", "Shadow Samurai", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10588)) {
      Core.EnsureAccept(10588);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("hakuwar", "Dark Zmey", "Zmey Alexandrite", 9);
      Core.HuntMonster("hakuwar", "Kitsune Spy", "Kitsune Kinchaku", 9);
      Core.EnsureComplete(10588);
    }
    if (!this.Story.QuestProgression(10589)) {
      Core.HuntMonsterQuest(10589, ["shadowbattleon", "Ouro Spawn", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10590)) {
      Core.HuntMonsterQuest(10590, ["yokaihunt", "Red Hare", ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiHunt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
