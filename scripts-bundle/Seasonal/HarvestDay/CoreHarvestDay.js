// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/CoreHarvestDay.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreHarvestDay = globalThis.CoreHarvestDay = class CoreHarvestDay {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get UMManaHarvest() { return this.__p_UMManaHarvest ?? []; }
  set UMManaHarvest(v) { this.__p_UMManaHarvest = v; }
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    if (Core.isSeasonalMapActive("harvest")) {
      this.Harvest();
      this.Turdraken();
      this.Float();
      this.Banquet();
      this.Grams();
      this.ArtixHome();
      this.FoulFarm();
      this.KillerKitchen();
      this.FurbleFeast();
      this.FurborgShip();
      this.MeatLab();
      this.GothicDream();
      this.MemetNightmare();
      this.NightmareWar();
      this.EpilTakeOver();
      this.BirdsWithHarms();
      this.EbilCorpHQ();
      this.BlightHarvest();
      this.ManaHarvest();
      this.MoglinFeast();
      this.CharityFeast();
      this.CryptFeast();
    } else {
      this.EbilCorpHQ();
    }
  }
  Harvest() {
    if ((Core.isCompletedBefore(136) || !Core.isSeasonalMapActive("harvest"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(130, "harvest", 36);
    if (!this.Story.QuestProgression(131)) {
      Core.EnsureAcceptmultiple([131, 420]);
      Core.GetMapItem(31, 1, "harvest");
      Core.EnsureComplete(420);
      Core.EnsureComplete(131);
    }
    if (!this.Story.QuestProgression(132)) {
      Core.EnsureAcceptmultiple([132, 421]);
      Core.HuntMonster("harvest", "Corn Stalker", "Corn Stalker Ears", 8, false);
      Core.EnsureComplete(421);
      Core.EnsureComplete(132);
    }
    if (!this.Story.QuestProgression(133)) {
      Core.EnsureAcceptmultiple([133, 422]);
      Core.HuntMonster("harvest", "Bad Apple", "Worm", 5, false);
      Core.EnsureComplete(422);
      Core.EnsureComplete(133);
    }
    if (!this.Story.QuestProgression(134)) {
      Core.EnsureAcceptmultiple([134, 423]);
      Core.HuntMonster("harvest", "Grapes of Wrath", "Whine", 8, false);
      Core.EnsureComplete(423);
      Core.EnsureComplete(134);
    }
    if (!this.Story.QuestProgression(135)) {
      Core.EnsureAccept(135);
      this.Story.MapItemQuest(135, "harvest", 37);
      Core.KillMonster("harvest", "Room1", "Left", "*", "Seeds");
      Core.EnsureComplete(135);
    }
    this.Story.KillQuest(136, "harvest", "Turdraken");
  }
  Turdraken() {
    if (!Core.IsMember) {
      return;
    }
    if ((Core.isCompletedBefore(430) || !Core.isSeasonalMapActive("turdraken"))) {
      return;
    }
    this.Harvest();
    this.Story.PreLoad(this);
    this.Story.KillQuest(139, "turdraken", "Bad Apple");
    this.Story.KillQuest(140, "turdraken", "Gourd Monster");
    this.Story.KillQuest(141, "turdraken", "Mad Strawberry");
    this.Story.KillQuest(142, "turdraken", "Pineapple Beast");
    this.Story.KillQuest(143, "turdraken", "Cholesterious");
    this.Story.MapItemQuest(429, "turdraken", 75);
    if (!this.Story.QuestProgression(430)) {
      Core.EnsureAccept(430);
      Core.HuntMonster("orctown", "Horc Warrior", "Pulled Horc Sandwich", false);
      Core.HuntMonster("farm", "Mosquito", "French Flies", false);
      Core.HuntMonster("GreenguardEast", "Spider", "Corn Cob Web", false);
      Core.HuntMonster("sewer", "GreenRat", "Ratatouille", false);
      Core.HuntMonster("uppercity", "Rhino Beetle", "Chocolate Covered Beetle", false);
      Core.EnsureComplete(430);
    }
  }
  Float() {
    if (!Core.IsMember) {
      return;
    }
    if ((Core.isCompletedBefore(897) || !Core.isSeasonalMapActive("float"))) {
      return;
    }
    this.Turdraken();
    this.Story.PreLoad(this);
    this.Story.KillQuest(893, "pines", "Red Shell Turtle");
    this.Story.KillQuest(894, "crashsite", "Sentry Bot");
    this.Story.KillQuest(895, "twilight", "Gressil");
    if (!this.Story.QuestProgression(896)) {
      Core.EnsureAccept(896);
      Core.HuntMonster("float", "Beleen Balloon", "Deflated Beleen", 4);
      Core.HuntMonster("float", "Cysero Balloon", "Deflated Cysero", 4);
      Core.EnsureComplete(896);
    }
    this.Story.KillQuest(897, "float", "Twilly Balloon");
  }
  Banquet() {
    if ((Core.isCompletedBefore(1436) || !Core.isSeasonalMapActive("banquet"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1433, "banquet", "Hungry Knight");
    this.Story.MapItemQuest(1434, "banquet", 712);
    this.Story.MapItemQuest(1435, "banquet", 713, 7);
    this.Story.KillQuest(1436, "banquet", "Hungry Knight Captain");
  }
  Grams() {
    if ((Core.isCompletedBefore(1444) || !Core.isSeasonalMapActive("grams"))) {
      return;
    }
    this.Banquet();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1441, "grams", 715);
    if (!this.Story.QuestProgression(1442)) {
      Core.EnsureAccept(1442);
      Core.HuntMonster("grams", "Wolf", "Wolf Pelt", 5);
      Core.HuntMonster("grams", "Wereboar", "Boar Tusk", 5);
      Core.HuntMonster("grams", "Spider", "Spider Silk", 5);
      Core.EnsureComplete(1442);
    }
    this.Story.KillQuest(1443, "grams", "Bandit");
    this.Story.KillQuest(1444, "grams", "Grumpy Granny");
  }
  ArtixHome() {
    if (!Core.IsMember) {
      return;
    }
    if ((Core.isCompletedBefore(1440) || !Core.isSeasonalMapActive("artixhome"))) {
      return;
    }
    this.Grams();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1437)) {
      Core.EnsureAccept(1437);
      Core.HuntMonster("artixhome", "Mosquito", "Mosquito Squashed", 7);
      Core.HuntMonster("artixhome", "Chaorrupted Poultrygeist", "Poultry Plucked", 6);
      Core.EnsureComplete(1437);
    }
    this.Story.MapItemQuest(1438, "artixhome", 714, 10);
    this.Story.KillQuest(1438, "artixhome", "Zombeh");
    this.Story.MapItemQuest(1439, "artixhome", 716, 5);
    this.Story.KillQuest(1439, "artixhome", "Treeant");
    this.Story.KillQuest(1440, "artixhome", "Zombeh");
  }
  FoulFarm() {
    if (((Core.isCompletedBefore(6090) && Core.CheckInventory("Muddy Soulflare")) || !Core.isSeasonalMapActive("foulfarm"))) {
      return;
    }
    this.ArtixHome();
    this.Story.PreLoad(this);
    this.Story.KillQuest(6086, "harvestzombie", "Golden Warrior");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Soulflare"))) {
      Core.AddDrop("Soulflare");
      Core.EnsureAccept(6088);
      Core.HuntMonster("battlefowl", "ChickenCow", "Box of Cyser-Os", 3, false);
      Bot.Wait.ForDrop("Soulflare");
      Core.EnsureComplete(6088);
    }
    if (!this.Story.QuestProgression(6087)) {
      Core.ChainComplete(6087);
    }
    if ((!this.Story.QuestProgression(6089) || !Core.CheckInventory("Muddy Soulflare"))) {
      Core.AddDrop("Muddy Soulflare");
      Core.EnsureAccept(6089);
      Core.HuntMonster("brightoak", "Tainted Earth", "Sticky Mud", 8, false);
      Bot.Wait.ForDrop("Muddy Soulflare");
      Core.EnsureComplete(6089);
    }
    this.Story.KillQuest(6090, "Dullahan", "Wretched Rider");
  }
  KillerKitchen() {
    if ((Core.isCompletedBefore(3214) || !Core.isSeasonalMapActive("killerkitchen"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(3209, "killerkitchen", 2231);
    if (!this.Story.QuestProgression(3210)) {
      Core.EnsureAccept(3210);
      Core.HuntMonster("harvest", "Corn Stalker", "Yellow Stalker Kernel", 10);
      Core.HuntMonster("harvest", "Corn Stalker", "White Stalker Kernel", 10);
      Core.EnsureComplete(3210);
    }
    if (!this.Story.QuestProgression(3211)) {
      Core.EnsureAccept(3211);
      Core.HuntMonster("harvest", "Bad Apple", "Good Apple Chunks", 6);
      Core.HuntMonster("harvest", "Grapes of Wrath", "Grapey Wrath", 6);
      Core.EnsureComplete(3211);
    }
    this.Story.KillQuest(3212, "killerkitchen", "Harvest Sneevil");
    this.Story.KillQuest(3213, "killerkitchen", "Turdrakolich");
    this.Story.KillQuest(3214, "killerkitchen", "Ultra Turdrakolich");
  }
  FurbleFeast() {
    if ((Core.isCompletedBefore(7224) || !Core.isSeasonalMapActive("furblefeast"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7214, "furblefeast", "Harvest Sneevil");
    this.Story.KillQuest(7215, "furblefeast", "Turkey");
    this.Story.KillQuest(7216, "furblefeast", "Mini Turdraken");
    if (!this.Story.QuestProgression(7217)) {
      Core.EnsureAccept(7217);
      Core.HuntMonster("furblefeast", "Harvest Sneevil", "Harvest Meat", 6);
      Core.HuntMonster("furblefeast", "Turkey", "Turkey Egg", 6);
      Core.EnsureComplete(7217);
    }
    this.Story.KillQuest(7218, "furblefeast", "Meat Zombie");
    this.Story.KillQuest(7219, "furblefeast", "Angry Furble");
    if (!this.Story.QuestProgression(7220)) {
      Core.EnsureAccept(7220);
      Core.GetMapItem(6843, 10, "furblefeast");
      Core.HuntMonster("poisonforest", "Treeant", "Treeant Pollen", 10);
      Core.EnsureComplete(7220);
    }
    this.Story.KillQuest(7221, "furblefeast", "Mecha Furble");
    if (!this.Story.QuestProgression(7222)) {
      Core.EnsureAccept(7222);
      Core.HuntMonster("crashsite", "Dwakel Warrior", "Breaking Tools", 5);
      Core.HuntMonster("crashsite", "Dwakel Blaster", "Smashing Tools", 5);
      Core.EnsureComplete(7222);
    }
    this.Story.MapItemQuest(7223, "furblefeast", 6844, 4);
    this.Story.KillQuest(7224, "furblefeast", "Furborg");
  }
  FurborgShip() {
    if ((Core.isCompletedBefore(7231) || !Core.isSeasonalMapActive("furborgship"))) {
      return;
    }
    this.FurbleFeast();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(7225, "furborgship", 6855);
    this.Story.MapItemQuest(7226, "furborgship", 6856);
    this.Story.MapItemQuest(7227, "furborgship", 6857);
    this.Story.MapItemQuest(7228, "furborgship", 6858);
    this.Story.MapItemQuest(7229, "furborgship", 6859);
    this.Story.KillQuest(7230, "furborgship", "Feegrix Queen");
    this.Story.KillQuest(7231, "furborgship", "Furborg Guard");
  }
  MeatLab() {
    if ((Core.isCompletedBefore(7213) || !Core.isSeasonalMapActive("meatlab"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7200, "bloodtusk", "Rhison");
    this.Story.MapItemQuest(7201, "meatlab", [6834, 6835]);
    if (!this.Story.QuestProgression(7202)) {
      Core.EnsureAccept(7202);
      Bot.Quests.UpdateQuest(1542);
      Core.HuntMonster("firestorm", "Firestorm Hatchling", "Firestorm Sample", 8, false);
      Core.EnsureComplete(7202);
    }
    this.Story.MapItemQuest(7203, "meatlab", [6836, 6837]);
    this.Story.KillQuest(7204, "pirates", "Fishwing");
    this.Story.MapItemQuest(7205, "meatlab", [6838, 6839]);
    this.Story.KillQuest(7206, "guru", "Trobble");
    this.Story.MapItemQuest(7207, "meatlab", 6840);
    this.Story.KillQuest(7208, "meatlab", "Meat Nubbin");
    this.Story.KillQuest(7209, "meatlab", "Electrical Fire");
    this.Story.KillQuest(7210, "meatlab", "Repair Drone");
    this.Story.MapItemQuest(7211, "meatlab", 6841, 6);
    this.Story.KillQuest(7211, "meatlab", "Meat Nubbin");
    if (!this.Story.QuestProgression(7212)) {
      Core.EnsureAccept(7212);
      Core.GetMapItem(6842, 1, "meatlab");
      Core.EnsureComplete(7212);
    }
    this.Story.KillQuest(7213, "meatlab", "Meatmongous");
  }
  GothicDream() {
    if ((Core.isCompletedBefore(7795) || !Core.isSeasonalMapActive("gothicdream"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7784, "gothicdream", "Monster Cake");
    this.Story.KillQuest(7785, "gothicdream", "Killer Cupcake");
    this.Story.KillQuest(7786, "gothicdream", "Angry Punch");
    this.Story.KillQuest(7787, "gothicdream", "Angry Punch");
    this.Story.KillQuest(7788, "gothicdream", "Ice Elemental");
    this.Story.KillQuest(7789, "gothicdream", "Ice Scream");
    if (!this.Story.QuestProgression(7790)) {
      Core.EnsureAccept(7790);
      Core.HuntMonster("gothicdream", "Bat Garland", "Bat Garland Slain", 5);
      Core.HuntMonster("gothicdream", "Spooky Lantern", "Spooky Lantern Slain", 5);
      Core.EnsureComplete(7790);
    }
    this.Story.MapItemQuest(7791, "gothicdream", [7820, 7821]);
    this.Story.KillQuest(7791, "gothicdream", ["Spooky Lantern", "Bat Garland"]);
    this.Story.KillQuest(7792, "gothicdream", "Spooky Lantern");
    this.Story.KillQuest(7793, "gothicdream", "Bed Monster");
    this.Story.KillQuest(7794, "gothicdream", "Sleep Paralysis");
    if (!this.Story.QuestProgression(7795)) {
      Core.EnsureAccept(7795);
      Core.HuntMonster("gothicdream", "Bat Garland", "Bats Chased Out", 8);
      Core.HuntMonster("gothicdream", "Ice Scream", "Ice Scream Mopped Up", 8);
      Core.HuntMonster("gothicdream", "Spooky Lantern", "Lantern Pieces Doomba\u0027d", 8);
      Core.EnsureComplete(7795);
    }
  }
  MemetNightmare() {
    if ((Core.isCompletedBefore(7808) || !Core.isSeasonalMapActive("memetnightmare"))) {
      return;
    }
    this.GothicDream();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(7796, "memetnightmare", 7836);
    this.Story.KillQuest(7797, "memetnightmare", "Eye Wyrm");
    this.Story.KillQuest(7798, "memetnightmare", "Burning Ember");
    if (!this.Story.QuestProgression(7799)) {
      Core.EnsureAccept(7799);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(57666, 8))) {
        Core.HuntMonster("memetnightmare", "Nightmare Maw", false);
      }
      Core.EnsureComplete(7799);
    }
    if (!this.Story.QuestProgression(7800)) {
      Core.EnsureAccept(7800);
      Core.HuntMonster("memetnightmare", "Fire Cyclone", "Box of Nails");
      Core.HuntMonster("memetnightmare", "Fire Cyclone", "Sturdy Board", 6);
      Core.EnsureComplete(7800);
    }
    this.Story.KillQuest(7801, "memetnightmare", "Eye Wyrm");
    this.Story.KillQuest(7802, "memetnightmare", "Eye Wyrm");
    this.Story.KillQuest(7803, "memetnightmare", "Nightmare Maw");
    if (!this.Story.QuestProgression(7804)) {
      Core.EnsureAccept(7804);
      Core.HuntMonster("memetnightmare", "Fire Cyclone", "Cyclone Slain", 5);
      Core.HuntMonster("memetnightmare", "Burning Ember", "Ember Slain", 5);
      Core.EnsureComplete(7804);
    }
    this.Story.KillQuest(7805, "memetnightmare", "Scuttlefish");
    this.Story.KillQuest(7806, "memetnightmare", "Cannibal Mermaid");
    this.Story.KillQuest(7807, "memetnightmare", "Dark Pit of Despair");
    if (!this.Story.QuestProgression(7808)) {
      Core.EnsureAccept(7808);
      Core.HuntMonster("memetnightmare", "Fire Cyclone", "Cyclones Subdued", 8);
      Core.HuntMonster("memetnightmare", "Burning Ember", "Embers Smothered", 8);
      Core.HuntMonster("memetnightmare", "Cannibal Mermaid", "Mermaids Dispersed", 8);
      Core.EnsureComplete(7808);
    }
  }
  NightmareWar() {
    if ((Core.isCompletedBefore(7813) || !Core.isSeasonalMapActive("nightmarewar"))) {
      return;
    }
    this.MemetNightmare();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7809, "nightmarewar", "Zombie Cicada");
    this.Story.KillQuest(7810, "nightmarewar", "Zombie Cicada");
    this.Story.KillQuest(7811, "nightmarewar", "Storm Core");
    this.Story.KillQuest(7812, "nightmarewar", "Storm Core");
    this.Story.KillQuest(7813, "nightmarewar", "THIS YEAR");
  }
  EpilTakeOver() {
    if ((((Core.isCompletedBefore(8953) && Core.isCompletedBefore(8970))) || !Core.isSeasonalMapActive("EbilTakeOver"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8937, "ebiltakeover", "Traitor Goon");
    this.Story.MapItemQuest(8938, "ebiltakeover", 10859, 4);
    this.Story.KillQuest(8939, "ebiltakeover", "Ebil Fishman");
    this.Story.KillQuest(8940, "ebiltakeover", "Ebil Kuro");
    this.Story.KillQuest(8941, "ebiltakeover", "EbilCorp Slime");
    this.Story.KillQuest(8942, "ebiltakeover", "Traitor Goon");
    this.Story.KillQuest(8943, "ebiltakeover", "EbilCorp Slime");
    this.Story.KillQuest(8945, "ebiltakeover", "Ebil Jack Sprat");
    this.Story.MapItemQuest(8946, "ebiltakeover", 10860, 5);
    if (!this.Story.QuestProgression(8947)) {
      Core.EnsureAccept(8947);
      Core.HuntMonster("ebiltakeover", "Ebil Battle Drone", "Ebil Battle Drone Defeated", 6);
      Core.HuntMonster("ebiltakeover", "Traitor Goon", "Traitor Goons Defeated", 6);
      Core.EnsureComplete(8947);
    }
    this.Story.KillQuest(8948, "ebiltakeover", "Ebil Battle Drone");
    this.Story.KillQuest(8949, "ebiltakeover", "Ebil General Porkon");
    if (!this.Story.QuestProgression(8950)) {
      Core.EnsureAccept(8950);
      Core.HuntMonster("ebiltakeover", "Ebil Fishman", "Fishman Defeated", 4);
      Core.HuntMonster("ebiltakeover", "EbilCorp Slime", "Slime Defeated", 4);
      Core.HuntMonster("ebiltakeover", "Ebil Battle Drone", "Drone Battled", 4);
      Core.EnsureComplete(8950);
    }
    this.Story.KillQuest(8951, "ebiltakeover", "Ebil Draconian");
    this.Story.KillQuest(8952, "ebiltakeover", "Traitor Goon");
    this.Story.KillQuest(8953, "ebiltakeover", "Ebil Red Dragon");
    this.Story.KillQuest(8967, "ebiltakeover", "Ebil Ghoul");
    if (!this.Story.QuestProgression(8968)) {
      Core.EnsureAccept(8968);
      Core.HuntMonster("ebiltakeover", "Traitor Goon", "Symptoms Checked", 10);
      Core.HuntMonster("ebiltakeover", "Ebil Fishman", "Food Crumbs", 5);
      Core.EnsureComplete(8968);
    }
    this.Story.KillQuest(8969, "ebiltakeover", "Mystery Meat");
    this.Story.KillQuest(8970, "ebiltakeover", "Smorgasbord");
  }
  BirdsWithHarms() {
    if ((Core.isCompletedBefore(8992) || !Core.isSeasonalMapActive("birdswithharms"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8972, "birdswithharms", [10913, 10924]);
    if (!this.Story.QuestProgression(8973)) {
      Core.EnsureAccept(8973);
      Core.HuntMonster("birdswithharms", "Birdbarian", "Birdbarian Weapon", 1, false);
      Core.HuntMonster("birdswithharms", "Fencing Finch", "Finch Weapon", 1, false);
      Core.HuntMonster("birdswithharms", "Unsettling Sparrow", "Sparrow Weapon", 1, false);
      Core.HuntMonster("birdswithharms", "Robber Ducky", "Ducky Weapon", 1, false);
      Core.EnsureComplete(8973);
    }
    this.Story.MapItemQuest(8974, "birdswithharms", 10914);
    this.Story.MapItemQuest(8975, "birdswithharms", 10915);
    if (!this.Story.QuestProgression(8976)) {
      Core.EnsureAccept(8976);
      Core.HuntMonster("birdswithharms", "Birdbarian", "Birdbarian Feather", 1, false);
      Core.HuntMonster("birdswithharms", "Fencing Finch", "Finch Feather", 1, false);
      Core.HuntMonster("birdswithharms", "Unsettling Sparrow", "Sparrow Feather", 1, false);
      Core.HuntMonster("birdswithharms", "Robber Ducky", "Ducky Feather", 1, false);
      Core.HuntMonster("birdswithharms", "Swole Swan", "Swan Feather", 1, false);
      Core.EnsureComplete(8976);
    }
    this.Story.MapItemQuest(8977, "birdswithharms", 10916);
    this.Story.MapItemQuest(8978, "birdswithharms", 10922);
    this.Story.MapItemQuest(8979, "birdswithharms", 10917);
    this.Story.MapItemQuest(8980, "birdswithharms", 10918, 6);
    this.Story.KillQuest(8980, "birdswithharms", "Bully Owl");
    this.Story.MapItemQuest(8981, "birdswithharms", 10919, 2);
    this.Story.KillQuest(8981, "birdswithharms", "Knight Owl");
    this.Story.KillQuest(8982, "birdswithharms", "Hoodini");
    Core.BuyItem("birdswithharms", 2183, "Stunned?! Parrot");
    this.Story.MapItemQuest(8983, "birdswithharms", 10923);
    this.Story.MapItemQuest(8984, "birdswithharms", 10920);
    this.Story.KillQuest(8985, "birdswithharms", "Turkonian");
    this.Story.KillQuest(8986, "birdswithharms", "Schwarzenegger");
    this.Story.KillQuest(8987, "birdswithharms", "Turking");
    Core.EquipClass(ClassType.Farm);
    Core.EnsureAccept(8992);
    Core.HuntMonster("birdswithharms", "Unsettling Sparrow", "Ruffled Feather", 1000, false, false);
    Core.EnsureComplete(8992);
  }
  EbilCorpHQ() {
    if (Core.isCompletedBefore(8407)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8398, "ebilcorphq", "Ziri");
    this.Story.KillQuest(8399, "ebilcorphq", "Alina");
    this.Story.KillQuest(8400, "ebilcorphq", "Victoria");
    this.Story.KillQuest(8401, "ebilcorphq", "Nulgath");
    this.Story.KillQuest(8402, "ebilcorphq", "Dage the Evil");
    this.Story.KillQuest(8403, "ebilcorphq", "Swaggy");
    this.Story.KillQuest(8404, "ebilcorphq", "Cysero");
    this.Story.KillQuest(8405, "ebilcorphq", "Gravelyn");
    if (!this.Story.QuestProgression(8406)) {
      Core.EnsureAccept(8406);
      Core.HuntMonster("ebilcorphq", "EbilCorp Goon", "Goon Defeated", 10);
      Core.HuntMonster("ebilcorphq", "EbilCorp Security", "Server Room Key", 1);
      Core.EnsureComplete(8406);
    }
    this.Story.KillQuest(8407, "ebilcorphq", "Master Chairman");
  }
  BlightHarvest() {
    if ((Core.isCompletedBefore(9481) || !Core.isSeasonalMapActive("blightharvest"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Cursed Corn", "Tantalocust", "Scales of Greed", "Fear Gorta", "Famine"];
    if (!this.Story.QuestProgression(9472)) {
      this.Story.MapItemQuest(9472, "blightharvest", 12334);
      this.Story.KillQuest(9472, "blightharvest", UseableMonsters[0]);
    }
    if (!this.Story.QuestProgression(9473)) {
      this.Story.MapItemQuest(9473, "blightharvest", 12335);
      this.Story.KillQuest(9473, "blightharvest", UseableMonsters[1]);
    }
    if (!this.Story.QuestProgression(9474)) {
      this.Story.MapItemQuest(9474, "blightharvest", 12336, 3);
      this.Story.KillQuest(9474, "blightharvest", [UseableMonsters[0], UseableMonsters[1]]);
    }
    this.Story.MapItemQuest(9475, "blightharvest", [12337, 12338]);
    if (!this.Story.QuestProgression(9476)) {
      Core.HuntMonsterQuest(9476, ["blightharvest", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9477)) {
      this.Story.MapItemQuest(9477, "blightharvest", 12339);
      this.Story.KillQuest(9477, "blightharvest", UseableMonsters[3]);
    }
    this.Story.MapItemQuest(9478, "blightharvest", [12340, 12341]);
    if (!this.Story.QuestProgression(9479)) {
      Core.HuntMonsterQuest(9479, "blightharvest", UseableMonsters[1]);
    }
    if (!this.Story.QuestProgression(9480)) {
      this.Story.MapItemQuest(9480, "blightharvest", 12342);
      this.Story.KillQuest(9480, "blightharvest", [UseableMonsters[1], UseableMonsters[3]]);
    }
    if (!this.Story.QuestProgression(9481)) {
      Core.HuntMonsterQuest(9481, ["blightharvest", UseableMonsters[4], ClassType.Solo]);
    }
  }
  ManaHarvest() {
    if ((Core.isCompletedBefore(9974) || !Core.isSeasonalMapActive("manaharvest"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(9966, "manaharvest", 13837);
    this.Story.KillQuest(9966, "manaharvest", this.UMManaHarvest[0]);
    if (!this.Story.QuestProgression(9967)) {
      Core.HuntMonsterQuest(9967, ["manaharvest", this.UMManaHarvest[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(9968, "manaharvest", [13838, 13839]);
    this.Story.MapItemQuest(9969, "manaharvest", 13840);
    this.Story.KillQuest(9969, "manaharvest", this.UMManaHarvest[2]);
    this.Story.MapItemQuest(9970, "manaharvest", 13841);
    this.Story.KillQuest(9970, "manaharvest", this.UMManaHarvest[3]);
    if (!this.Story.QuestProgression(9976)) {
      Core.HuntMonsterQuest(9976, ["manaharvest", this.UMManaHarvest[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9971)) {
      Core.HuntMonsterQuest(9971, ["manaharvest", this.UMManaHarvest[5], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9972)) {
      Core.HuntMonsterQuest(9972, ["manaharvest", this.UMManaHarvest[6], ClassType.Farm]);
    }
    this.Story.MapItemQuest(9973, "manaharvest", [13842, 13843]);
    if (!this.Story.QuestProgression(9974)) {
      Core.HuntMonsterQuest(9974, ["manaharvest", this.UMManaHarvest[7], ClassType.Solo]);
    }
  }
  MoglinFeast() {
    if ((Core.isCompletedBefore(10497) || !Core.isSeasonalMapActive("moglinfeast"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Dianthus Fae", "Pumpkin Mimic", "Hay Fever Sylph", "Redcap Mush", "Fall Fae Queen"];
    if (!this.Story.QuestProgression(10489)) {
      this.Story.MapItemQuest(10489, "moglinfeast", 15189);
      Core.HuntMonsterQuest(10489, ["moglinfeast", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10490)) {
      this.Story.MapItemQuest(10490, "moglinfeast", 15190);
      Core.HuntMonsterQuest(10490, ["moglinfeast", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10491)) {
      Core.EnsureAccept(10491);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("moglinfeast", "Dianthus Fae", "Dianthus Pollen", 10);
      Core.HuntMonster("moglinfeast", "Pumpkin Mimic", "Peeled Mimic", 5);
      Core.EnsureComplete(10491);
    }
    if (!this.Story.QuestProgression(10492)) {
      this.Story.MapItemQuest(10492, "moglinfeast", 15191, 6);
    }
    if (!this.Story.QuestProgression(10493)) {
      Core.EnsureAccept(10493);
      this.Story.MapItemQuest(10493, "moglinfeast", 15192);
      Core.HuntMonster("moglinfeast", UseableMonsters[2], "Golden Blooms", 40);
      Core.EnsureComplete(10493);
    }
    if (!this.Story.QuestProgression(10494)) {
      this.Story.MapItemQuest(10494, "moglinfeast", 15193);
      Core.HuntMonsterQuest(10494, ["moglinfeast", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10495)) {
      this.Story.MapItemQuest(10495, "moglinfeast", 15194, 6);
    }
    if (!this.Story.QuestProgression(10496)) {
      Core.EnsureAccept(10496);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("moglinfeast", "Hay Fever Sylph", "Sylph Pollen", 8);
      Core.HuntMonster("moglinfeast", "Redcap Mush", "Sauteed Mush", 8);
      Core.EnsureComplete(10496);
    }
    if (!this.Story.QuestProgression(10497)) {
      Core.HuntMonsterQuest(10497, ["moglinfeast", UseableMonsters[4], ClassType.Solo]);
    }
  }
  CharityFeast() {
    if ((Core.isCompletedBefore(10947) || !Core.isSeasonalMapActive("charityfeast"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Fall Fae Queen", "Masked Skeleton", "Pumpkin Blossom Fae", "Sluagh King", "Sluagh Warrior", "Uninvited Guest"];
    this.Story.KillQuest(10938, "charityfeast", UseableMonsters[2]);
    this.Story.KillQuest(10939, "charityfeast", UseableMonsters[5]);
    this.Story.MapItemQuest(10940, "charityfeast", 16408, 10);
    if (!this.Story.QuestProgression(10941)) {
      Core.EnsureAccept(10941);
      Core.HuntMonster("charityfeast", UseableMonsters[2], "Pumpkin Rind", 6);
      Core.HuntMonster("charityfeast", UseableMonsters[5], "Embroidered Handkerchief", 6);
      Core.EnsureComplete(10941);
    }
    this.Story.MapItemQuest(10942, "charityfeast", [16409, 16410, 16411]);
    this.Story.KillQuest(10943, "charityfeast", UseableMonsters[0]);
    this.Story.KillQuest(10944, "charityfeast", UseableMonsters[1]);
    this.Story.KillQuest(10945, "charityfeast", UseableMonsters[4]);
    if (!this.Story.QuestProgression(10946)) {
      Core.EnsureAccept(10946);
      Core.HuntMonster("charityfeast", UseableMonsters[1], "Chipped Mask", 6);
      Core.HuntMonster("charityfeast", UseableMonsters[4], "Sluagh Feather", 6);
      Core.EnsureComplete(10946);
    }
    this.Story.KillQuest(10947, "charityfeast", UseableMonsters[3]);
  }
  CryptFeast() {
    if ((Core.isCompletedBefore(10961) || !Core.isSeasonalMapActive("cryptfeast"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Masked Skeleton", "Undead Bear", "Vengeful Ghost", "Anatomical Puppet", "Warped Ghost", "Pack of Undead Werewolves", "Blood Blossom Fae", "Fall Unseelie Queen", "Sluagh Warrior", "Masked Warriors", "The Last Lady"];
    if (!this.Story.QuestProgression(10952)) {
      Core.EnsureAccept(10952);
      Core.Jump("r2", "Left");
      Core.HuntMonster("cryptfeast", UseableMonsters[0], "Scarred Bone", 113);
      Core.EnsureComplete(10952);
    }
    this.Story.MapItemQuest(10953, "cryptfeast", 16424);
    this.Story.KillQuest(10953, "cryptfeast", UseableMonsters[1]);
    Core.EnsureComplete(10953);
    this.Story.KillQuest(10954, "cryptfeast", UseableMonsters[2]);
    this.Story.MapItemQuest(10955, "cryptfeast", 16425);
    this.Story.KillQuest(10955, "cryptfeast", UseableMonsters[3]);
    this.Story.KillQuest(10956, "cryptfeast", UseableMonsters[4]);
    this.Story.MapItemQuest(10957, "cryptfeast", 16426);
    this.Story.KillQuest(10957, "cryptfeast", UseableMonsters[5]);
    this.Story.MapItemQuest(10958, "cryptfeast", 16427);
    this.Story.KillQuest(10958, "cryptfeast", UseableMonsters[6]);
    this.Story.KillQuest(10959, "cryptfeast", UseableMonsters[7]);
    if (!this.Story.QuestProgression(10960)) {
      Core.EnsureAccept(10960);
      Core.HuntMonster("cryptfeast", UseableMonsters[8], "Sluagh\u0027s Heart", 9);
      Core.HuntMonster("cryptfeast", UseableMonsters[9], "Warrior\u0027s Mask", 9);
      Core.EnsureComplete(10960);
    }
    this.Story.KillQuest(10961, "cryptfeast", UseableMonsters[10]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreHarvestDay();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
