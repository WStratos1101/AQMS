// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/NewYear/CoreNewYear.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreNewYear = globalThis.CoreNewYear = class CoreNewYear {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    Core.RunCore();
    Core.SetOptions(false);
  }
  DoAll() {
    if (!Core.isSeasonalMapActive("newyear")) {
      return;
    }
    this.NewYear();
    this.DarkSun();
    this.Frostmane();
    this.Everfrost();
    this.ChronoPhoenix();
    this.TimeRitual();
    this.ChronoForge();
    this.Possibility();
  }
  NewYear() {
    if ((Core.isCompletedBefore(1531) || !Core.isSeasonalMapActive("newyear"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(463, "newyear", "Sneevil");
    this.Story.KillQuest(464, "newyear", ["Sneevil", "Sneevil"]);
    this.Story.KillQuest(465, "newyear", "Ice Master Yeti");
    this.Story.MapItemQuest(1524, "newyearlab", 762);
    this.Story.KillQuest(1525, "newyearlab", "Chaos-Saw Sneevil");
    this.Story.MapItemQuest(1526, "newyearlab", 763, 6);
    this.Story.KillQuest(1527, "newyearlab", ["Chaos Rhino Beetle", "Chaos Rhino Beetle"]);
    this.Story.KillQuest(1528, "newyearlab", "Chaorrupted Polar Bear");
    this.Story.MapItemQuest(1530, "newyearlab", [764, 765, 766, 767]);
    this.Story.KillQuest(1531, "newyearlab", "Iadoa");
  }
  DarkSun() {
    if ((Core.isCompletedBefore(2597) || !Core.isSeasonalMapActive("darksun"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2589, "darkoviaforest", 1595, 3);
    this.Story.MapItemQuest(2589, "darksun", 1596, 4);
    if (!this.Story.QuestProgression(2590)) {
      Core.EnsureAccept(2590);
      Core.KillMonster("lycanwar", "War", "Left", "*", "Raskar\u0027s Location");
      Core.KillMonster("lycanwar", "War", "Left", "*", "Jealous Whispers");
      Core.KillMonster("vampirewar", "War", "Left", "*", "Knowledge about Jinella");
      Core.KillMonster("vampirewar", "War", "Left", "*", "Unfounded Rumors");
      Core.EnsureComplete(2590);
    }
    this.Story.KillQuest(2591, "darksun", "Aku");
    if (!this.Story.QuestProgression(2592)) {
      Core.EnsureAccept(2592);
      Core.GetMapItem(1604, 1, "darkoviaforest");
      Core.HuntMonster("darkoviagrave", "Albino Bat ", "Spy Slain", 7);
      Core.EnsureComplete(2592);
    }
    this.Story.MapItemQuest(2593, "darksun", 1597);
    if (!this.Story.QuestProgression(2594)) {
      Core.EnsureAccept(2594);
      Core.HuntMonster("darkoviaforest", "Blood Maggot", "Blood Maggot Slain", 4);
      Core.HuntMonster("darkoviaforest", "Dire Wolf", "Dire Wolf Slain", 4);
      Core.EnsureComplete(2594);
    }
    this.Story.MapItemQuest(2595, "darksun", 1598);
    if (!this.Story.QuestProgression(2596)) {
      Core.EnsureAccept(2596);
      Core.GetMapItem(1599, 6, "darksun");
      Core.HuntMonster("darkoviagrave", "Skeletal Fire Mage", "Solar Flare", 5);
      Core.EnsureComplete(2596);
    }
    this.Story.KillQuest(2597, "darksun", "Raskar");
  }
  Frostmane() {
    if ((Core.isCompletedBefore(3281) || !Core.isSeasonalMapActive("frostmane"))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(3271)) {
      Core.EnsureAccept(3271);
      Core.HuntMonster("frostmane", "Pine Troll", "Lunar Herbs", 5);
      Core.HuntMonster("frostmane", "Pine Troll", "Moon Wood", 5);
      Core.EnsureComplete(3271);
    }
    this.Story.KillQuest(3272, "frostmane", "Arctic Wolf");
    this.Story.MapItemQuest(3273, "frostmane", 2326);
    this.Story.KillQuest(3274, "frostmane", "Abandoned Dolly");
    this.Story.KillQuest(3275, "frostmane", "Abandoned Dolly");
    this.Story.KillQuest(3276, "frostmane", "Shadow Person");
    this.Story.KillQuest(3277, "frostmane", "Rock");
    this.Story.KillQuest(3278, "frostmane", "Rock");
    this.Story.MapItemQuest(3279, "frostmane", 2325);
    this.Story.KillQuest(3280, "frostmane", "Nightmare Frostmane");
    this.Story.KillQuest(3281, "frostmane", "Ultra Nightmare Frostmane");
  }
  Everfrost() {
    if ((Core.isCompletedBefore(6152) || !Core.isSeasonalMapActive("everfrost"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6144, "everfrost", "Arctic Wolf");
    this.Story.MapItemQuest(6145, "everfrost", [5565, 5566]);
    this.Story.MapItemQuest(6145, "everfrost", 5567, 2);
    this.Story.MapItemQuest(6146, "everfrost", 5568);
    this.Story.KillQuest(6147, "everfrost", "Ice Spitter");
    this.Story.KillQuest(6148, "everfrost", "Frozen Treeant");
    this.Story.MapItemQuest(6149, "everfrost", 5569);
    this.Story.KillQuest(6150, "everfrost", "Chill Shard");
    this.Story.MapItemQuest(6151, "everfrost", 5570, 4);
    this.Story.KillQuest(6151, "everfrost", "Ice Golem");
    this.Story.KillQuest(6152, "everfrost", "Chillbite");
  }
  ChronoPhoenix() {
    if ((Core.isCompletedBefore(7275) || !Core.isSeasonalMapActive("chronophoenix"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7265, "chronophoenix", "Phoenix Fire");
    this.Story.KillQuest(7266, "chronophoenix", "Chrono-Assistant");
    this.Story.KillQuest(7267, "chronophoenix", "Errant Spacetime Energy");
    this.Story.MapItemQuest(7268, "chronophoenix", 6905, 5);
    this.Story.KillQuest(7269, "chronophoenix", "Frost Elemental");
    this.Story.KillQuest(7270, "chronophoenix", "Errant Spacetime Energy");
    if (!this.Story.QuestProgression(7271)) {
      Core.EnsureAccept(7271);
      Core.KillMonster("chronophoenix", "r5", "Left", "Phoenix Fire", "Fire Extinguished", 10);
      Core.EnsureComplete(7271);
    }
    this.Story.MapItemQuest(7272, "chronophoenix", 6906);
    this.Story.KillQuest(7273, "chronophoenix", "2019");
    this.Story.KillQuest(7274, "chronophoenix", "Chrono-Phoenix");
    this.Story.MapItemQuest(7275, "chronophoenix", 6907);
  }
  TimeRitual() {
    if ((Core.isCompletedBefore(7867) || !Core.isSeasonalMapActive("timeritual"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7860, "bludrut", "Rock Elemental");
    this.Story.KillQuest(7861, "sandsea", "Bupers Camel");
    this.Story.KillQuest(7862, "undergroundlabb", "Window");
    this.Story.KillQuest(7863, "thespan", "Shadowscythe");
    this.Story.KillQuest(7864, "mountainpath", "Ore Balboa");
    this.Story.KillQuest(7865, "worldsoul", "Radioactive Hydra");
    this.Story.KillQuest(7866, "timeritual", "Au\u0027eir");
    this.Story.KillQuest(7867, "timeritual", "Chronocide");
  }
  ChronoForge() {
    if ((Core.isCompletedBefore(9536) || !Core.isSeasonalMapActive("chronogem"))) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(9533)) {
      Core.EnsureAccept(9533);
      Core.HuntMonster("earthstorm", "Ruby Golem", "Uncut Ruby", 4);
      Core.HuntMonster("earthstorm", "Sapphire Golem", "Uncut Sapphire", 4);
      Core.HuntMonster("earthstorm", "Diamond Golem", "Uncut Diamond", 4);
      Core.HuntMonster("earthstorm", "Emerald Golem", "Uncut Emerald", 4);
      Core.EnsureComplete(9533);
    }
    if (!this.Story.QuestProgression(9534)) {
      Core.EnsureAccept(9534);
      Core.HuntMonster("battleunderc", "Crystalized Jellyfish", "Jellyfish\u0027s Alexandrite", 6);
      Core.HuntMonster("battleunderc", "Green Crystalized Undead", "Undead\u0027s Peridot", 6);
      Core.EnsureComplete(9534);
    }
    if (!this.Story.QuestProgression(9535)) {
      Core.EnsureAccept(9535);
      Core.HuntMonster("templesiege", "Overdriven Paladin", "Paladin Runes", 6);
      Core.HuntMonster("templesiege", "Light Elemental", "Light Gem", 6);
      Core.EnsureComplete(9535);
    }
    if (!Core.isCompletedBefore(9536)) {
      Core.EquipClass(ClassType.Farm);
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9536, "chronogem", "Gem Forgemaster");
    }
  }
  Possibility() {
    if ((Core.isCompletedBefore(11011) || !Core.isSeasonalMapActive("possibility"))) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(11011, "possibility", "Calladus, Dragon Master");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreNewYear();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
