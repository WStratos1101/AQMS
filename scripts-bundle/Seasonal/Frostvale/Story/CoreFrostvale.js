// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/Story/CoreFrostvale.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");

var CoreFrostvale = globalThis.CoreFrostvale = class CoreFrostvale {
  constructor() {
    this.Core = Core;
    this.Bot = Bot;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get GlaceraStory() { return __singleton("GlaceraStory"); }
  set GlaceraStory(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  DoAll(SwordofHope = false, IcyHolly = false) {
    if (!Core.isSeasonalMapActive("frostvale")) {
      Core.Logger(`it is Currently ${DateTime.Now}, The Maps Will Be out In December, as per the Design Notes.`);
      return;
    }
    this.IceCave();
    this.SnowGlobe();
    this.Alpine();
    this.SnowyVale();
    this.IceRise();
    this.ColdWindValley();
    this.Battlefield();
    this.Darkwinter();
    this.Frozensoul();
    this.Howardshill();
    this.Icerisepast();
    this.Winterhorror();
    this.Cryostorm();
    this.Icewindpass();
    this.Icepike();
    this.FrostvalPastPresentandFuture();
    this.Snowview();
    this.SnowviewRace();
    this.DeerHunt();
    this.BowJangles();
    this.GlaceTomb();
    this.Fimbultomb();
    this.MountOtzi();
    this.Otziwar();
    this.HolidayHotel();
    this.HolidayHorror();
    this.FrostvalGala();
    this.UnsungNecropolis();
    this.DragonFrostval();
    this.CapellaPeak();
  }
  IceCave() {
    if ((Core.isCompletedBefore(906) || !Core.isSeasonalMapActive("icecave"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(155, "icecave", "Frosty");
    this.Story.KillQuest(156, "icecave", "Snow Golem");
    this.Story.KillQuest(157, "icecave", "Frozen Moglin");
    this.Story.KillQuest(158, "icecave", "Ice Spider");
    this.Story.KillQuest(159, "icecave", "Polar Bear");
    this.Story.KillQuest(160, "icecave", "Frost Dragon");
    this.Story.KillQuest(161, "factory", "Sneevil Toy Maker");
    this.Story.KillQuest(162, "factory", "Snow Golem");
    this.Story.KillQuest(163, "factory", "Ebilsneezer");
    this.Story.KillQuest(164, "frost", "FrostScythe");
    this.Story.KillQuest(456, "icecave", "Frosty");
    this.Story.MapItemQuest(457, "yulgar", 85);
    this.Story.KillQuest(457, "icecave", "Frozen Moglin");
    this.Story.MapItemQuest(458, "battleontown", 86);
    this.Story.KillQuest(458, "icecave", "Frozen Moglin");
    this.Story.KillQuest(459, "factory", "Sneevil Toy Maker");
    this.Story.KillQuest(460, "northlandlight", "Santy Claws");
    this.Story.MapItemQuest(461, "battleontown", 87);
    this.Story.KillQuest(461, "icecave", "Frozen Moglin");
    this.Story.ChainQuest(905);
  }
  SnowGlobe() {
    if ((Core.isCompletedBefore(1508) || !Core.isSeasonalMapActive("snowglobe"))) {
      return;
    }
    if (!Core.isCompletedBefore(905)) {
      this.IceCave();
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(906, "snowglobe", 243, 10);
    this.Story.KillQuest(906, "snowglobe", "Snow Golem");
    this.Story.KillQuest(907, "snowglobe", "Snow Golem");
    this.Story.KillQuest(908, "snowglobe", "snowman Soldier");
    this.Story.KillQuest(909, "snowglobe", "Garaja");
    this.Story.MapItemQuest(910, "goldenruins", 244, 10);
    this.Story.KillQuest(910, "goldenruins", "Golden Warrior");
    this.Story.KillQuest(911, "goldenruins", "Frost Lion");
    this.Story.KillQuest(912, "goldenruins", "Golden Warrior");
    this.Story.KillQuest(913, "goldenruins", "Maximillian Lionfang");
  }
  Alpine() {
    if ((Core.isCompletedBefore(1521) || !Core.isSeasonalMapActive("alpine"))) {
      return;
    }
    if (!Core.isCompletedBefore(913)) {
      this.SnowGlobe();
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1508, "alpine", 758);
    this.Story.KillQuest(1509, "alpine", "Glacier Mole");
    this.Story.MapItemQuest(1510, "alpine", 759, 10);
    this.Story.MapItemQuest(1511, "alpine", 760, 13);
    this.Story.KillQuest(1512, "alpine", "Frost Lion");
    this.Story.KillQuest(1516, "alpine", "Frozen Deserter");
    this.Story.KillQuest(1513, "alpine", "Wendigo");
    if (!this.Story.QuestProgression(1519)) {
      Core.EnsureAccept(1519);
      Core.GetMapItem(761, 10, "icevolcano");
      Core.HuntMonster("icevolcano", "Snow Golem", "Snow Golem Melted", 10);
      Core.HuntMonster("icevolcano", "Dead-ly Ice Elemental", "Ice Elemental Melted", 10);
      Core.EnsureComplete(1519);
    }
    this.Story.KillQuest(1520, "icevolcano", "Ice Symbiote");
    this.Story.KillQuest(1521, "icevolcano", "Dead Morice");
  }
  SnowyVale(SwordofHope = false) {
    if ((Core.isCompletedBefore(2576) || !Core.isSeasonalMapActive("snowyvale"))) {
      return;
    }
    if (!Core.isCompletedBefore(1521)) {
      this.Alpine();
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Ray of Hope", "Sands of Time");
    this.Story.MapItemQuest(2522, "snowyvale", 1584);
    this.Story.KillQuest(2523, "snowyvale", "Polar Golem");
    this.Story.MapItemQuest(2524, "snowyvale", 1585, 6);
    this.Story.MapItemQuest(2525, "snowyvale", 1586);
    this.Story.MapItemQuest(2526, "frostdeep", 1587, false);
    if (!this.Story.QuestProgression(2527)) {
      Core.EnsureAccept(2527);
      Core.HuntMonster("frostdeep", "Polar Elemental", "Glacier Core", 4);
      Core.HuntMonster("frostdeep", "Polar Golem", "Frozen Snowball", 5);
      Core.EnsureComplete(2527);
    }
    if (!this.Story.QuestProgression(2528)) {
      Core.EnsureAccept(2528);
      Core.HuntMonster("frostdeep", "Polar Golem", "Diamond Snowflake", 6);
      Core.HuntMonster("frostdeep", "Temple Prowler", "IceHeart Amulet", 3);
      Core.HuntMonster("frostdeep", "Polar Elemental", "Frozen Heart", 3);
      Core.EnsureComplete(2528);
    }
    if (!this.Story.QuestProgression(2529)) {
      Core.EnsureAccept(2529);
      Core.HuntMonster("frostdeep", "Temple Prowler", "Frozen Fang", 10);
      Core.HuntMonster("frostdeep", "Polar Mole", "Dirty Claw", 5);
      Core.EnsureComplete(2529);
    }
    if (!this.Story.QuestProgression(2530)) {
      Core.EnsureAccept(2530);
      Core.HuntMonster("frostdeep", "Polar Spider", "Poison Ice Spine", 7);
      Core.HuntMonster("frostdeep", "Polarwyrm Rider", "Tainted Wyrm Scale", 6);
      Core.EnsureComplete(2530);
    }
    this.Story.KillQuest(2531, "frostdeep", "Ancient Golem");
    if (!this.Story.QuestProgression(2532)) {
      Core.EnsureAccept(2532);
      Core.HuntMonster("frostdeep", "Polar Golem", "Frozen Breath", 6);
      Core.HuntMonster("frostdeep", "Polar Golem", "Crystal Snowflake", 10);
      Core.HuntMonster("frostdeep", "Polar Elemental", "Crystalline Spine", 10);
      Core.EnsureComplete(2532);
    }
    if (!this.Story.QuestProgression(2533)) {
      Core.EnsureAccept(2533);
      Core.HuntMonster("frostdeep", "Polar Mole", "Frosty Snout", 8);
      Core.HuntMonster("frostdeep", "Temple Prowler", "Frozen Fang", 4);
      Core.HuntMonster("frostdeep", "Temple Prowler", "Frosted Tail", 4);
      Core.EnsureComplete(2533);
    }
    if (!this.Story.QuestProgression(2534)) {
      Core.EnsureAccept(2534);
      Core.HuntMonster("frostdeep", "Temple Spider", "Spider Meat", 7);
      Core.HuntMonster("frostdeep", "Temple Maggot", "Maggot Spit", 3);
      Core.EnsureComplete(2534);
    }
    if (!this.Story.QuestProgression(2535)) {
      Core.EnsureAccept(2535);
      Core.HuntMonster("frostdeep", "Temple Prowler", "Icy Whip", 5);
      Core.HuntMonster("frostdeep", "Temple Maggot", "Poisoned Fang", 5);
      Core.EnsureComplete(2535);
    }
    if (!this.Story.QuestProgression(2536)) {
      Core.EnsureAccept(2536);
      Core.HuntMonster("frostdeep", "Ancient Golem", "Sands of Time", 6);
      Core.HuntMonster("frostdeep", "Ancient Golem", "Obsidian Key", 2);
      Core.EnsureComplete(2536);
    }
    if (!this.Story.QuestProgression(2537)) {
      Core.EnsureAccept(2537);
      Core.HuntMonster("frostdeep", "Polarwyrm Rider", "Vestigial Wyrm Toe", 10);
      Core.HuntMonster("frostdeep", "Polar Mole", "Frigid Fur Pelt", 10);
      Core.HuntMonster("frostdeep", "Polar Mole", "Frost Lion Tail", 6);
      Core.EnsureComplete(2537);
    }
    if (!this.Story.QuestProgression(2538)) {
      Core.EnsureAccept(2538);
      Core.HuntMonster("frostdeep", "Polar Mole", "Frozen Tear", 7);
      Core.HuntMonster("frostdeep", "Temple Spider", "Lion Haunch", 5);
      Core.HuntMonster("frostdeep", "Polar Spider", "Frozen Venom", 5);
      Core.EnsureComplete(2538);
    }
    if (!this.Story.QuestProgression(2539)) {
      Core.EnsureAccept(2539);
      Core.HuntMonster("frostdeep", "Polar Draconian", "Deadly Defroster", 3);
      Core.HuntMonster("frostdeep", "Temple Maggot", "Larvae Silk", 3);
      Core.EnsureComplete(2539);
    }
    if (!this.Story.QuestProgression(2540)) {
      Core.EnsureAccept(2540);
      Core.HuntMonster("frostdeep", "Temple Spider", "Bucket of Snow Golem", 4);
      Core.HuntMonster("frostdeep", "Polar Spider", "Polar Spider Egg", 6);
      Core.EnsureComplete(2540);
    }
    if (!this.Story.QuestProgression(2541)) {
      Core.EnsureAccept(2541);
      Core.HuntMonster("frostdeep", "Ancient Golem", "Ancient Rune", 2);
      Core.HuntMonster("frostdeep", "Ancient Golem", "Ruby Eye", 3);
      Core.EnsureComplete(2541);
    }
    if (!this.Story.QuestProgression(2542)) {
      Core.EnsureAccept(2542);
      Core.HuntMonster("frostdeep", "Temple Prowler", "Prowler Claw", 7);
      Core.HuntMonster("frostdeep", "Polar Elemental", "Frost Breath", 4);
      Core.HuntMonster("frostdeep", "Polar Elemental", "Frigid Femur", 7);
      Core.EnsureComplete(2542);
    }
    if (!this.Story.QuestProgression(2543)) {
      Core.EnsureAccept(2543);
      Core.HuntMonster("frostdeep", "Ancient Maggot", "Decayed Silk Shroud", 10);
      Core.HuntMonster("frostdeep", "Ancient Maggot", "Rotten Larva Shell", 9);
      Core.EnsureComplete(2543);
    }
    if (!this.Story.QuestProgression(2544)) {
      Core.EnsureAccept(2544);
      Core.HuntMonster("frostdeep", "Ancient Prowler", "Scrap of Prowler Fur", 9);
      Core.HuntMonster("frostdeep", "Ancient Prowler", "Prowler Tongue", 5);
      Core.EnsureComplete(2544);
    }
    if (!this.Story.QuestProgression(2545)) {
      Core.EnsureAccept(2545);
      Core.HuntMonster("frostdeep", "Ancient Mole", "Bone Shard", 7);
      Core.HuntMonster("frostdeep", "Ancient Mole", "Hourglass Sand", 6);
      Core.EnsureComplete(2545);
    }
    if (!this.Story.QuestProgression(2546)) {
      Core.EnsureAccept(2546);
      Core.HuntMonster("frostdeep", "Ancient Prowler", "Wyrm Dirt", 4);
      Core.HuntMonster("frostdeep", "Ancient Maggot", "Temple Dust Mite", 4);
      Core.HuntMonster("frostdeep", "Ancient Mole", "Dried Blood", 5);
      Core.EnsureComplete(2546);
    }
    if (!this.Story.QuestProgression(2547)) {
      Core.EnsureAccept(2547);
      Core.HuntMonster("frostdeep", "Ancient Terror", "Heart of Darkness", 10);
      Core.HuntMonster("frostdeep", "Ancient Terror", "Heart of Gold", 12);
      Core.EnsureComplete(2547);
    }
  }
  IceRise() {
    if ((Core.isCompletedBefore(2582) || !Core.isSeasonalMapActive("icerise"))) {
      return;
    }
    if (!Core.isCompletedBefore(2547)) {
      this.SnowyVale();
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2576, "icerise", 1592, 5);
    this.Story.MapItemQuest(2577, "icerise", 1593);
    this.Story.KillQuest(2578, "icerise", "Polar Golem");
    if (!this.Story.QuestProgression(2579)) {
      Core.EnsureAccept(2579);
      Core.HuntMonster("icerise", "Polar Golem", "Page 3", 1);
      Core.HuntMonster("icerise", "Arctic DireWolf", "Page 4", 1);
      Core.HuntMonster("icerise", "Polar Elemental", "Page 2", 1);
      Core.EnsureComplete(2579);
    }
    if (!this.Story.QuestProgression(2580)) {
      Core.EnsureAccept(2580);
      Core.HuntMonster("icerise", "Arctic DireWolf", "Page 6", 1);
      Core.HuntMonster("icerise", "Polar Elemental", "Page 1", 1);
      Core.HuntMonster("icerise", "Polar Golem", "Page 7", 1);
      Core.EnsureComplete(2580);
    }
    this.Story.KillQuest(2581, "icerise", "Arctic DireWolf");
    this.Story.KillQuest(2582, "icerise", "Kezeroth");
  }
  ColdWindValley() {
    if ((Core.isCompletedBefore(6132) || !Core.isSeasonalMapActive("coldwindvalley"))) {
      return;
    }
    if (!Core.isCompletedBefore(2582)) {
      this.IceRise();
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6122, "coldwindvalley", 5547);
    this.Story.MapItemQuest(6122, "coldwindvalley", 5548);
    this.Story.MapItemQuest(6122, "coldwindvalley", 5549);
    this.Story.MapItemQuest(6122, "coldwindvalley", 5550);
    this.Story.KillQuest(6123, "coldwindvalley", "Hail Elemental");
    if (!this.Story.QuestProgression(6124)) {
      Core.EnsureAccept(6124);
      Core.GetMapItem(5551, 5, "coldwindvalley");
      Core.HuntMonster("farm", "Scarecrow", "Pitchforks", 5);
      Core.EnsureComplete(6124);
    }
    this.Story.KillQuest(6125, "coldwindvalley", "Arctic Wolf");
    this.Story.MapItemQuest(6126, "coldwindvalley", 5552);
    this.Story.KillQuest(6126, "coldwindvalley", "Ice Master Yeti");
    this.Story.MapItemQuest(6127, "coldwindvalley", 5553, 2);
    this.Story.KillQuest(6127, "coldwindvalley", "Snow Golem");
    this.Story.MapItemQuest(6128, "coldwindvalley", 5554);
    this.Story.KillQuest(6128, "coldwindvalley", "Coal Imp");
    this.Story.KillQuest(6129, "coldwindvalley", "Frost Goblin");
    this.Story.MapItemQuest(6130, "coldwindvalley", 5555);
    this.Story.MapItemQuest(6131, "coldwindvalley", 5556);
    this.Story.KillQuest(6131, "coldwindvalley", "Arctusk");
    if (!this.Story.QuestProgression(6132)) {
      Core.EnsureAccept(6132);
      Core.GetMapItem(5557, 8, "coldwindvalley");
      Core.HuntMonster("coldwindvalley", "Snow Golem", "Elemental Ice", 5);
      Core.EnsureComplete(6132);
    }
  }
  Battlefield(ReturnEarly = false) {
    if ((Core.isCompletedBefore(2575) || !Core.isSeasonalMapActive("battlefield"))) {
      return;
    }
    if (!Core.isCompletedBefore(6132)) {
      this.ColdWindValley();
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(2570, "newbie", "Slime", false);
    if (ReturnEarly) {
      return;
    }
    this.Story.KillQuest(2571, "hydra", "Fire Imp", false);
    this.Story.KillQuest(2572, "farm", "Treeant", false);
    this.Story.KillQuest(2573, "orctown", "Horc Warrior", false);
    this.Story.KillQuest(2574, "yokairiver", "Kappa Ninja", false);
    this.Story.KillQuest(2575, "creatures", "Red Bird", false);
  }
  Darkwinter() {
    if ((Core.isCompletedBefore(3260) || !Core.isSeasonalMapActive("darkwinter"))) {
      return;
    }
    if (!Core.isCompletedBefore(2575)) {
      this.Battlefield();
    }
    Core.ChangeAlignment(Alignment.Good);
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(3217)) {
      Core.EnsureAccept(3217);
      Core.HuntMonster("darkwinter", "Blighted Moglin", "Frostval Gift", 5);
      Core.HuntMonster("darkwinter", "Blighted Moglin", "Frostval Dessert", 5);
      Core.HuntMonster("darkwinter", "White Stalker", "Frostval Decoration", 5);
      Core.EnsureComplete(3217);
    }
    this.Story.KillQuest(3218, "darkwinter", "White Stalker");
    this.Story.KillQuest(3219, "darkwinter", "Blighted Deer");
    this.Story.KillQuest(3220, "darkwinter", "Ice Golem");
    this.Story.KillQuest(3221, "darkwinter", "Legion Minion");
    this.Story.MapItemQuest(3222, "darkwinter", [2280, 2281], 6);
    this.Story.KillQuest(3223, "darkwinter", "Blighted Deer");
    this.Story.MapItemQuest(3257, "darkwinter", 2315);
    this.Story.KillQuest(3258, "darkwinter", "Ice Golem");
    this.Story.KillQuest(3259, "darkwinter", "Frost Golem");
    this.Story.KillQuest(3260, "darkwinter", "Frost Fang");
  }
  Frozensoul() {
    if ((Core.isCompletedBefore(7264) || !Core.isSeasonalMapActive("frozensoul"))) {
      return;
    }
    if (!Core.isCompletedBefore(3260)) {
      this.Darkwinter();
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7262, "frozensoul", "Frozen Minion", false);
    this.Story.KillQuest(7263, "frozensoul", "Jack Frost", false);
    this.Story.KillQuest(7264, "frozensoul", "FrozenSoul Queen", false);
  }
  Howardshill() {
    if ((Core.isCompletedBefore(7854) || !Core.isSeasonalMapActive("howardshill"))) {
      return;
    }
    if (!Core.isCompletedBefore(7264)) {
      this.Frozensoul();
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(7843, "howardshill", 7921);
    this.Story.KillQuest(7843, "howardshill", "Frozen Wisp");
    this.Story.MapItemQuest(7844, "howardshill", 7922);
    this.Story.KillQuest(7845, "howardshill", "Frozen Treeant");
    this.Story.KillQuest(7846, "howardshill", "FrostBite");
    this.Story.KillQuest(7847, "howardshill", "Chillybones");
    this.Story.KillQuest(7848, "howardshill", "Frozen Treeant");
    this.Story.KillQuest(7849, "howardshill", "Chillybones");
    this.Story.KillQuest(7850, "howardshill", "Chillybones");
    this.Story.KillQuest(7851, "howardshill", "FrostBite");
    this.Story.KillQuest(7852, "howardshill", "Frozen Wisp");
    this.Story.MapItemQuest(7853, "howardshill", 7924);
    this.Story.KillQuest(7853, "howardshill", "Chillybones");
    this.Story.KillQuest(7854, "howardshill", "Howard\u0027s Grief");
  }
  Icerisepast() {
    if (((!Core.IsMember || Core.isCompletedBefore(3904)) || !Core.isSeasonalMapActive("Icerisepast"))) {
      return;
    }
    if (!Core.isCompletedBefore(7854)) {
      this.Howardshill();
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3899, "icerisepast", "Ice Wolf");
    this.Story.KillQuest(3900, "icerisepast", ["Ice Bear", "Ice Bear", "Ice Bear"]);
    this.Story.MapItemQuest(3901, "icerisepast", 2987);
    this.Story.KillQuest(3902, "icerisepast", "Guard Drumlin");
    if (!this.Story.QuestProgression(3903)) {
      Core.EnsureAccept(3903);
      Core.KillMonster("icerisepast", "r7", "Left", "Drumlin", "Inhabitant found", 7);
      Core.EnsureComplete(3903);
    }
    if (!this.Story.QuestProgression(3904)) {
      Core.EnsureAccept(3904);
      Core.HuntMonster("icerisepast", "Ice Drumlinster", "Ice Drumlinster Defeated");
      Core.EnsureComplete(3904);
    }
  }
  Winterhorror() {
    if ((Core.isCompletedBefore(7859) || !Core.isSeasonalMapActive("winterhorror"))) {
      return;
    }
    if (!Core.isCompletedBefore(3904)) {
      this.Icerisepast();
    }
    this.Story.PreLoad(this);
    if (!Bot.Quests.IsUnlocked(7858)) {
      Core.EnsureAcceptmultiple([7856, 7857]);
      Core.KillMonster("winterhorror", "Enter", "Spawn", "*", "Monster Gem", 5);
      Core.EnsureComplete(7856);
      Core.KillMonster("winterhorror", "Enter", "Spawn", "*", "Mega Monster Gem", 3);
      Core.EnsureComplete(7857);
    }
    this.Story.KillQuest(7858, "winterhorror", "Arthur and Elise");
    this.Story.KillQuest(7859, "winterhorror", "Howard\u0027s Rage");
  }
  Gifthulu() {
    if (!Core.isSeasonalMapActive("gifthulu")) {
      return;
    }
  }
  Cryostorm() {
    if (!Bot.Quests.IsUnlocked(4705)) {
      Core.Logger("Quests are locked. Running Glacera Script.");
      this.GlaceraStory.DoAll();
    }
    if ((Core.isCompletedBefore(4716) || !Core.isSeasonalMapActive("cryostorm"))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(4705)) {
      Core.EnsureAccept(4705);
      Core.GetMapItem(4069, 1, "cryostorm");
      Core.GetMapItem(4070, 1, "cryostorm");
      Core.HuntMonster("cryostorm", "Glacial Elemental", "Snowglobe Shard", 10);
      Core.EnsureComplete(4705);
    }
    this.Story.MapItemQuest(4706, "cryostorm", 4067, 8);
    if (!this.Story.QuestProgression(4707)) {
      Core.EnsureAccept(4707);
      Core.HuntMonster("cryostorm", "Glacial Wolf", "Cloth Found", 7);
      Core.HuntMonster("cryostorm", "Cryo Mammoth", "Fur Found", 3);
      Core.HuntMonster("cryostorm", "Glacial Elemental", "Glacial Frostvale Bells", 5);
      Core.EnsureComplete(4707);
    }
    this.Story.KillQuest(4708, "cryostorm", "Glacial Wolf");
    if (!this.Story.QuestProgression(4709)) {
      Core.EnsureAccept(4709);
      Core.GetMapItem(4068, 1, "cryostorm");
      Core.HuntMonster("cryostorm", "Glacial Wolf", "Glacial Wolf Defeated", 6);
      Core.EnsureComplete(4709);
    }
    if (!this.Story.QuestProgression(4710)) {
      Core.EnsureAccept(4710);
      Core.HuntMonster("cryostorm", "Cryo Mammoth", "Gilded Moglin Ornament", 2);
      Core.HuntMonster("cryostorm", "Glacial Elemental", "Frosty Wreath", 3);
      Core.HuntMonster("cryostorm", "Glacial Wolf", "Frostval Cane", 5);
      Core.HuntMonster("cryostorm", "Cryo Mammoth", "Frostval Bells", 7);
      Core.HuntMonster("cryostorm", "Glacial Elemental", "Frostval Lights", 10);
      Core.EnsureComplete(4710);
    }
    this.Story.KillQuest(4711, "cryostorm", "Behemoth");
    if (!Core.isCompletedBefore(4716)) {
      Core.EnsureAccept(4712);
      Core.HuntMonster("cryowar", "Frost Reaper", "Cryo War Medal", 10);
      Core.EnsureComplete(4712);
    }
    this.Story.KillQuest(4716, "cryowar", "Super-Charged Karok");
  }
  Icewindpass() {
    if ((Core.isCompletedBefore(5596) || !Core.isSeasonalMapActive("icewindpass"))) {
      return;
    }
    if (!Core.isCompletedBefore(4716)) {
      this.Cryostorm();
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5587, "icewindpass", 5074, 5);
    this.Story.KillQuest(5588, "icewindpass", "Glacial Elemental");
    if (!this.Story.QuestProgression(5589)) {
      Core.EnsureAccept(5589);
      Core.GetMapItem(5075, 5, "icewindpass");
      Core.HuntMonster("icewindpass", "Glacial Elemental", "Iced Mana", 9);
      Core.EnsureComplete(5589);
    }
    this.Story.KillQuest(5590, "icewindpass", "Living Snow");
    this.Story.KillQuest(5591, "icewindpass", "Frost Invader");
    this.Story.KillQuest(5592, "icewindpass", "Frostspawn Symbiote");
    this.Story.KillQuest(5593, "icewindpass", "Frost Invader");
    this.Story.KillQuest(5594, "icewindpass", "Frostspawn Horror");
    if (!this.Story.QuestProgression(5595)) {
      Core.EnsureAccept(5595);
      Core.HuntMonster("icewindpass", "Frost Invader", "Frost Invader Slain", 5);
      Core.HuntMonster("icewindpass", "Frostspawn Troll", "Frostspawn Troll Slain", 5);
      Core.EnsureComplete(5595);
    }
    if (!this.Story.QuestProgression(5596)) {
      Core.EnsureAccept(5596);
      Core.HuntMonster("icewindpass", "Polar Golem", "Living Snow", 3);
      Core.HuntMonster("icewindpass", "Glacial Elemental", "Elemental Icicles", 3);
      Core.EnsureComplete(5596);
    }
  }
  Icepike() {
    if ((Core.isCompletedBefore(5617) || !Core.isSeasonalMapActive("icepike"))) {
      return;
    }
    if (!Core.isCompletedBefore(5596)) {
      this.Icewindpass();
    }
    this.Story.PreLoad(this);
    if (!Bot.Quests.IsUnlocked(5606)) {
      Core.EnsureAccept(5597);
      Core.HuntMonster("icewindwar", "Kezeroth\u0027s Blade", "Frostspawn Medal", 10);
      Core.EnsureComplete(5597);
    }
    this.Story.KillQuest(5601, "icewindwar", "Soricomorpha");
    if (!this.Story.QuestProgression(5606)) {
      Core.EnsureAccept(5606);
      Core.GetMapItem(5085, 2, "icepike");
      Core.HuntMonster("icepike", "Living Ice", "Ice Monsters Slain", 8);
      Core.EnsureComplete(5606);
    }
    this.Story.MapItemQuest(5607, "icepike", [5086, 5087]);
    if (!this.Story.QuestProgression(5608)) {
      Core.EnsureAccept(5608);
      Core.GetMapItem(5088, 5, "icepike");
      Core.HuntMonster("icepike", "Ice Lord", "Frozen Crystals", 5);
      Core.EnsureComplete(5608);
    }
    this.Story.MapItemQuest(5609, "icepike", 5089);
    this.Story.KillQuest(5610, "icepike", "Frozen Moglin");
    this.Story.KillQuest(5612, "icepike", "Frozen Moglinster");
    this.Story.MapItemQuest(5613, "icepike", 5090);
    this.Story.KillQuest(5614, "icepike", "Crystal of Glacera");
    this.Story.MapItemQuest(5615, "icepike", 5091);
    this.Story.KillQuest(5616, "icepike", "Chained Kezeroth");
    this.Story.KillQuest(5617, "icepike", "Karok The Fallen");
  }
  FrostvalPastPresentandFuture() {
    if ((Core.isCompletedBefore(6648) || !Core.isSeasonalMapActive("frostvalperil"))) {
      return;
    }
    if (!Core.isCompletedBefore(5617)) {
      this.Icepike();
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6636, "frostvalpast", "Ice Master Yeti");
    this.Story.MapItemQuest(6637, "frostvalpast", 6165);
    this.Story.KillQuest(6638, "frostvalnext", "Arcane Fire");
    this.Story.KillQuest(6639, "frostvalnext", "Frozen Moglin");
    this.Story.KillQuest(6640, "frostvalnext", "Ice Golem");
    this.Story.KillQuest(6641, "frostvalnext", "Xanta Claus");
    this.Story.MapItemQuest(6642, "frostvalnext", 6165);
    this.Story.KillQuest(6643, "frostvalpresent", "Time Wraith");
    if (!this.Story.QuestProgression(6644)) {
      Core.EnsureAccept(6644);
      Core.HuntMonster("frostvalpresent", "Echo of Cysero", "Echo of Cysero Defeated", 1);
      Core.HuntMonster("frostvalpresent", "Echo of Lim", "Echo of Lim Defeated", 1);
      Core.HuntMonster("frostvalpresent", "Echo of Sora", "Echo of Sora Defeated", 1);
      Core.HuntMonster("frostvalpresent", "Echo of Warlic", "Echo of Warlic Defeated", 1);
      Core.EnsureComplete(6644);
    }
    this.Story.MapItemQuest(6645, "frostvalpresent", 6165);
    this.Story.MapItemQuest(6646, "frostvalfuture", 6166, 6);
    this.Story.KillQuest(6647, "frostvalfuture", "Frost Fiend");
    this.Story.KillQuest(6648, "frostvalfuture", "Wargoth the Frozen");
  }
  Snowview() {
    if ((Core.isCompletedBefore(9015) || !Core.isSeasonalMapActive("snowview"))) {
      return;
    }
    if (!Core.isCompletedBefore(6648)) {
      this.FrostvalPastPresentandFuture();
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9006)) {
      Core.EnsureAccept(9006);
      Core.HuntMonster("snowview", "Mountain Owl", "Owl Feather Bundle", 7);
      Core.HuntMonster("snowview", "Arctic Fox", "Fox Fur Tuft", 7);
      Core.EnsureComplete(9006);
    }
    this.Story.MapItemQuest(9007, "snowview", [10989, 10990]);
    this.Story.KillQuest(9008, "snowview", "Tundra Steed");
    this.Story.MapItemQuest(9009, "snowview", 10991);
    this.Story.KillQuest(9009, "snowview", "Arctic Fox");
    this.Story.MapItemQuest(9010, "snowview", 10992, 4);
    this.Story.KillQuest(9010, "snowview", "Mountain Owl");
    this.Story.MapItemQuest(9011, "snowview", 10993, 5);
    this.Story.MapItemQuest(9011, "snowview", 10994);
    this.Story.KillQuest(9012, "snowview", "Tundra Steed");
    if (!this.Story.QuestProgression(9013)) {
      Core.EnsureAccept(9013);
      Core.HuntMonster("snowview", "Mountain Owl", "Owl Feathers", 7);
      Core.HuntMonster("snowview", "Arctic Fox", "Fox Fur", 7);
      Core.EnsureComplete(9013);
    }
    this.Story.MapItemQuest(9014, "snowview", 10995);
    this.Story.KillQuest(9014, "snowview", "Tundra Steed");
    this.Story.KillQuest(9015, "snowview", "Vaderix");
  }
  SnowviewRace() {
    if ((Core.isCompletedBefore(9026) || !Core.isSeasonalMapActive("snowviewrace"))) {
      return;
    }
    if (!Core.isCompletedBefore(9015)) {
      this.Snowview();
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(9017, "snowviewrace", 11010);
    this.Story.KillQuest(9017, "snowviewrace", "Mountain Owl");
    this.Story.KillQuest(9018, "snowviewrace", "Tundra Steed");
    this.Story.MapItemQuest(9019, "snowviewrace", [11011, 11012, 11013]);
    if (!this.Story.QuestProgression(9020)) {
      Core.EnsureAccept(9020);
      Core.GetMapItem(11014, 1, "snowviewrace");
      Core.HuntMonster("snowviewrace", "Mountain Owl", "Owl Corralled", 7);
      Core.HuntMonster("snowviewrace", "Tundra Steed", "Horses Corralled", 7);
      Core.EnsureComplete(9020);
    }
    this.Story.MapItemQuest(9021, "snowviewrace", 11015);
    this.Story.KillQuest(9021, "snowviewrace", "Juvenile Vaderix");
    this.Story.KillQuest(9022, "snowviewrace", "Juvenile Vaderix");
    this.Story.MapItemQuest(9023, "snowviewrace", 11016);
    this.Story.KillQuest(9023, "snowviewrace", "Bandit");
    if (!this.Story.QuestProgression(9024)) {
      Core.EnsureAccept(9024);
      Core.HuntMonster("snowviewrace", "Bandit", "Bandits\u0027 Sash", 7);
      Core.HuntMonster("snowviewrace", "Juvenile Vaderix", "Vaderix Legs", 7);
      Core.EnsureComplete(9024);
    }
    this.Story.KillQuest(9025, "snowviewrace", "Bandit Fletcher");
    this.Story.KillQuest(9026, "snowviewrace", "Aurora Vaderix");
  }
  DeerHunt() {
    if ((Bot.Quests.IsUnlocked(8433) || !Core.isSeasonalMapActive("deerhunt"))) {
      return;
    }
    if (!Core.isCompletedBefore(9026)) {
      this.SnowviewRace();
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8423)) {
      Core.EnsureAccept(8423);
      Core.GetMapItem(9372, 1, "deerhunt");
      Core.HuntMonster("deerhunt", "Deer?", "Animals Defeated", 8);
      Core.EnsureComplete(8423);
    }
    this.Story.KillQuest(8424, "deerhunt", "Deer?");
    if (!this.Story.QuestProgression(8425)) {
      Core.EnsureAccept(8425);
      Core.GetMapItem(9373, 4, "deerhunt");
      Core.HuntMonster("deerhunt", "Frightened Owl", "Owl Talon Sample", 8);
      Core.HuntMonster("deerhunt", "Scared Wolf", "Wolf Claw Sample", 8);
      Core.EnsureComplete(8425);
    }
    this.Story.MapItemQuest(8426, "deerhunt", [9374, 9375]);
    this.Story.KillQuest(8427, "deerhunt", "Frightened Owl");
    this.Story.KillQuest(8428, "deerhunt", "Deer?");
    this.Story.MapItemQuest(8429, "deerhunt", 9376, 6);
    if (!this.Story.QuestProgression(8430)) {
      Core.EnsureAccept(8430);
      Core.HuntMonster("deerhunt", "Scared Wolf", "Wolf Pelt Offering", 5);
      Core.HuntMonster("deerhunt", "Frightened Owl", "Owl Feather Offering", 5);
      Core.HuntMonster("deerhunt", "Deer?", "Deer Hide Offering", 5);
      Core.EnsureComplete(8430);
    }
    this.Story.KillQuest(8431, "deerhunt", "Zweinichthirsch");
    this.Story.MapItemQuest(8432, "deerhunt", 9377);
  }
  BowJangles() {
    if ((Core.isCompletedBefore(7828) || !Core.isSeasonalMapActive("frostvale"))) {
      return;
    }
    if (!Core.isCompletedBefore(8432)) {
      this.DeerHunt();
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7819, "towerofmirrors", "Scarletta");
    this.Story.KillQuest(7820, "epicvordred", "Ultra Vordred");
    this.Story.KillQuest(7821, "palace", "Misery Eel");
    Bot.Quests.UpdateQuest(4361);
    this.Story.KillQuest(7822, "treetitanbattle", "Dakka the Dire Dragon");
    this.Story.KillQuest(7823, "darkoviaforest", "Lich Of The Stone");
    if (!this.Story.QuestProgression(7824)) {
      Core.EnsureAccept(7824);
      Core.HuntMonster("underworld", "Dreadfiend of Nulgath", "Dreadfiend Gone", 5);
      Core.HuntMonster("underworld", "Infernalfiend", "Infernalfiend Mauled", 5);
      Core.HuntMonster("underworld", "Bloodfiend", "Bloodfiend Destroyed", 5);
      Core.EnsureComplete(7824);
    }
    if (!this.Story.QuestProgression(7825)) {
      Core.EnsureAccept(7825);
      Core.HuntMonster("judgement", "Minos", "Minos Defeated", 1);
      Core.HuntMonster("judgement", "Rhadamanthys", "Rhadamanthys Beaten", 1);
      Core.HuntMonster("judgement", "Aeacus", "Aeacus Slain", 1);
      Core.EnsureComplete(7825);
    }
    this.Story.KillQuest(7826, "doomvault", "Princess Angler");
    this.Story.KillQuest(7827, "orecavern", "Naga Baas");
    Bot.Quests.UpdateQuest(2814);
    this.Story.KillQuest(7828, "stormtemple", "Chaos Lord Lionfang");
  }
  GlaceTomb() {
    if ((Core.isCompletedBefore(9506) || !Core.isSeasonalMapActive("frostvale"))) {
      return;
    }
    if (!Core.isCompletedBefore(7828)) {
      this.BowJangles();
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(9497, "glacetomb", [12421, 12422]);
    this.Story.KillQuest(9498, "glacetomb", "Auberon");
    this.Story.KillQuest(9499, "glacetomb", "Snow Fairy");
    this.Story.KillQuest(9500, "glacetomb", "Auberon");
    this.Story.MapItemQuest(9501, "glacetomb", 12423, 7);
    this.Story.MapItemQuest(9501, "glacetomb", [12424, 12425]);
    this.Story.MapItemQuest(9502, "glacetomb", 12426);
    this.Story.KillQuest(9502, "glacetomb", "Snow Fairy");
    this.Story.MapItemQuest(9503, "glacetomb", [12427, 12428]);
    this.Story.KillQuest(9503, "glacetomb", "Draugr");
    this.Story.MapItemQuest(9504, "glacetomb", 12429, 5);
    this.Story.MapItemQuest(9505, "glacetomb", 12430, 3);
    this.Story.KillQuest(9505, "glacetomb", "Draugr");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9506, "glacetomb", "Kriomein");
  }
  Fimbultomb() {
    if ((Core.isCompletedBefore(9518) || !Core.isSeasonalMapActive("fimbultomb"))) {
      return;
    }
    if (!Core.isCompletedBefore(9506)) {
      this.GlaceTomb();
    }
    this.Story.MapItemQuest(9509, "fimbultomb", [12490, 12491]);
    this.Story.KillQuest(9509, "fimbultomb", "Draugr");
    this.Story.MapItemQuest(9510, "fimbultomb", 12492, 7);
    this.Story.KillQuest(9510, "fimbultomb", "Sullied Auberon");
    if (!this.Story.QuestProgression(9511)) {
      Core.EnsureAccept(9511);
      Core.HuntMonster("fimbultomb", "Draugr", "Frosted Armor", 6);
      Core.HuntMonster("fimbultomb", "Sullied Auberon", "Bear Claws", 6);
      Core.EnsureComplete(9511);
    }
    this.Story.MapItemQuest(9512, "fimbultomb", 12493);
    this.Story.KillQuest(9512, "fimbultomb", "Ettin Golem");
    this.Story.MapItemQuest(9513, "fimbultomb", [12494, 12495, 12496]);
    this.Story.MapItemQuest(9514, "fimbultomb", 12497, 7);
    this.Story.KillQuest(9514, "fimbultomb", "Ettin Golem");
    this.Story.KillQuest(9515, "fimbultomb", "Daselm");
    this.Story.KillQuest(9516, "fimbultomb", "Peter");
    this.Story.MapItemQuest(9517, "fimbultomb", 12498, 2);
    this.Story.KillQuest(9517, "fimbultomb", "Ettin Golem");
    this.Story.KillQuest(9518, "fimbultomb", "Fimbulventr Witch");
  }
  MountOtzi() {
    if ((Core.isCompletedBefore(8444) || !Core.isSeasonalMapActive("MountOtzi"))) {
      return;
    }
    if (!Core.isCompletedBefore(9518)) {
      this.Fimbultomb();
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8434, "MountOtzi", 9437, 7);
    this.Story.KillQuest(8435, "MountOtzi", "Stitched Stag");
    this.Story.KillQuest(8436, "MountOtzi", "Gauden Hound");
    if (!this.Story.QuestProgression(8437)) {
      this.Story.MapItemQuest(8437, "MountOtzi", 9388);
      this.Story.MapItemQuest(8437, "MountOtzi", 9387, 6);
      this.Story.KillQuest(8437, "MountOtzi", "Stitched Stag");
    }
    if (!this.Story.QuestProgression(8438)) {
      this.Story.MapItemQuest(8438, "MountOtzi", 9389);
      this.Story.KillQuest(8438, "MountOtzi", "Gauden Hound");
    }
    if (!this.Story.QuestProgression(8439)) {
      Core.EnsureAccept(8439);
      Core.GetMapItem(9390, 7, "MountOtzi");
      Core.HuntMonster("MountOtzi", "Gauden Hound", "Hounds Repelled", 6);
      Core.HuntMonster("MountOtzi", "Mangled Stag", "Mangled Stags Repelled", 6);
      Core.EnsureComplete(8439);
    }
    if (!this.Story.QuestProgression(8440)) {
      this.Story.MapItemQuest(8440, "MountOtzi", 9391);
      this.Story.KillQuest(8440, "MountOtzi", "Sluagh Warrior");
    }
    if (!this.Story.QuestProgression(8441)) {
      this.Story.MapItemQuest(8441, "MountOtzi", 9392);
      this.Story.KillQuest(8441, "MountOtzi", "Mangled Stag");
    }
    if (!this.Story.QuestProgression(8442)) {
      this.Story.MapItemQuest(8442, "MountOtzi", 9393, 7);
      this.Story.KillQuest(8442, "MountOtzi", "Sluagh Warrior");
    }
    if (!this.Story.QuestProgression(8443)) {
      this.Story.MapItemQuest(8443, "MountOtzi", 9394);
      this.Story.KillQuest(8443, "MountOtzi", "Sluagh Warrior");
    }
    this.Story.KillQuest(8444, "MountOtzi", "Sluagh Mellori", false);
  }
  Otziwar() {
    if (Core.isCompletedBefore(8451)) {
      return;
    }
    if (!Core.isCompletedBefore(8444)) {
      this.MountOtzi();
    }
    this.Story.PreLoad(this);
    if (!Core.isCompletedBefore(8448)) {
      Core.EnsureAcceptmultiple([8446, 8447]);
      Core.HuntMonster("otziwar", "Sluagh Warrior", "Sluagh Medals", 5);
      Core.EnsureComplete(8446);
      Core.HuntMonster("otziwar", "Sluagh Warrior", "Mega Sluagh Medals", 3);
      Core.EnsureComplete(8447);
    }
    this.Story.KillQuest(8448, "otziwar", "Sluagh Warrior");
    this.Story.KillQuest(8449, "otziwar", "Gauden Hound");
    this.Story.KillQuest(8450, "otziwar", "Sluagh Mellori");
    this.Story.KillQuest(8451, "otziwar", "Huntress Valais");
  }
  HolidayHotel() {
    if ((Core.isCompletedBefore(10003) || !Core.isSeasonalMapActive("holidayhotel"))) {
      return;
    }
    if (!Core.isCompletedBefore(8451)) {
      this.Otziwar();
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Hydrochloric Acid", "Lost Giftbox", "Cold Apparition", "Hotel Guest", "Memory Leech"];
    if (!this.Story.QuestProgression(9993)) {
      Core.HuntMonsterQuest(9993, ["holidayhotel", UseableMonsters[0], ClassType.Farm]);
    }
    this.Story.MapItemQuest(9994, [[13977, 5, "holidayhotel"], [13967, 1, "holidayhotel"], [13968, 1, "holidayhotel"]]);
    if (!this.Story.QuestProgression(9995)) {
      Core.HuntMonsterQuest(9995, ["holidayhotel", UseableMonsters[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(9996, "holidayhotel", [13969, 13970]);
    this.Story.KillQuest(9996, "holidayhotel", UseableMonsters[2]);
    this.Story.MapItemQuest(9997, "holidayhotel", [13971, 13972]);
    this.Story.KillQuest(9997, "holidayhotel", UseableMonsters[2]);
    this.Story.MapItemQuest(9998, "holidayhotel", [13973, 13974, 13975]);
    if (!this.Story.QuestProgression(10001)) {
      Core.HuntMonsterQuest(10001, ["holidayhotel", UseableMonsters[3], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10002, "holidayhotel", 13976);
    if (!this.Story.QuestProgression(10003)) {
      Core.HuntMonsterQuest(10003, ["holidayhotel", UseableMonsters[4], ClassType.Solo]);
    }
  }
  HolidayHorror() {
    if ((Core.isCompletedBefore(10014) || !Core.isSeasonalMapActive("holidayhorror"))) {
      return;
    }
    if (!Core.isCompletedBefore(10003)) {
      this.HolidayHotel();
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Trey Simulacrum", "Hydrochloric Acid", "Alteon Simulacrum", "Lynaria Simulacrum", "Brittany Simulacrum", "Brentan Simulacrum", "La Simulacrum", "Re Simulacrum", "Cold Apparition", "Hotel Guest", "Yaga", "Mockingbird", "Cold Grudge"];
    if (!this.Story.QuestProgression(10005)) {
      Core.HuntMonsterQuest(10005, ["holidayhorror", UseableMonsters[8], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10006, "holidayhorror", 13994);
    this.Story.KillQuest(10006, "holidayhorror", UseableMonsters[0]);
    this.Story.MapItemQuest(10007, "holidayhorror", 13995, 4);
    this.Story.KillQuest(10007, "holidayhorror", UseableMonsters[1]);
    if (!this.Story.QuestProgression(10008)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(10008);
      Core.HuntMonster("holidayhorror", UseableMonsters[2], "Alteon\u0027s Shard");
      Core.HuntMonster("holidayhorror", UseableMonsters[3], "Lynaria\u0027s Shard");
      Core.EnsureComplete(10008);
    }
    if (!this.Story.QuestProgression(10009)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(10009);
      Core.HuntMonster("holidayhorror", UseableMonsters[4], "Brittany\u0027s Shard");
      Core.HuntMonster("holidayhorror", UseableMonsters[5], "Brentan\u0027s Shard");
      Core.EnsureComplete(10009);
    }
    if (!this.Story.QuestProgression(10010)) {
      Core.EnsureAccept(10010);
      Core.KillMonster("holidayhorror", "r7", "Left", UseableMonsters[6], "La\u0027s Shard");
      Core.KillMonster("holidayhorror", "r7", "Left", UseableMonsters[7], "Re\u0027s Shard");
      this.Story.MapItemQuest(10010, "holidayhorror", 13996);
    }
    this.Story.MapItemQuest(10011, [[13997, 1, "holidayhorror"], [13998, 5, "holidayhorror"]]);
    this.Story.MapItemQuest(10012, "holidayhorror", 14000);
    this.Story.KillQuest(10012, "holidayhorror", UseableMonsters[9]);
    this.Story.MapItemQuest(10013, "holidayhorror", 13999);
    this.Story.KillQuest(10013, "holidayhorror", UseableMonsters[10]);
    if (!this.Story.QuestProgression(10014)) {
      Core.CutSceneFixer("holidayhorror", "r12", "Cut3");
      Core.HuntMonsterQuest(10014, ["holidayhorror", UseableMonsters[11], ClassType.Solo]);
    }
  }
  FrostvalGala() {
    if ((Core.isCompletedBefore(10523) || !Core.isSeasonalMapActive("frostvalgala"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Vaughn Knight", "Granville Knight", "Noelle Knight", "Unsung Knight", "Unsung Beast", "Unsung Queen"];
    if (!this.Story.QuestProgression(10514)) {
      this.Story.MapItemQuest(10514, "frostvalgala", [15286, 15287]);
      Core.HuntMonsterQuest(10514, ["frostvalgala", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10515)) {
      Core.EnsureAccept(10515);
      this.Story.MapItemQuest(10515, "frostvalgala", 15288, false);
      Core.HuntMonster("frostvalgala", UseableMonsters[1], "Granville Crest", 6);
      Core.EnsureComplete(10515);
    }
    if (!this.Story.QuestProgression(10516)) {
      this.Story.MapItemQuest(10516, "frostvalgala", 15289);
      Core.HuntMonsterQuest(10516, ["frostvalgala", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10517)) {
      this.Story.MapItemQuest(10517, [[15290, 5, "frostvalgala"], [15291, 1, "frostvalgala"], [15292, 1, "frostvalgala"]]);
    }
    if (!this.Story.QuestProgression(10518)) {
      Core.HuntMonsterQuest(10518, ["frostvalgala", UseableMonsters[0], ClassType.Farm], ["frostvalgala", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10519)) {
      Core.HuntMonsterQuest(10519, ["frostvalgala", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10520)) {
      this.Story.MapItemQuest(10520, "frostvalgala", 15293, 5);
    }
    if (!this.Story.QuestProgression(10521)) {
      this.Story.MapItemQuest(10521, "frostvalgala", 15294);
      Core.HuntMonsterQuest(10521, ["frostvalgala", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10522)) {
      Core.HuntMonsterQuest(10522, ["frostvalgala", UseableMonsters[4], ClassType.Farm], ["frostvalgala", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10523)) {
      Core.HuntMonsterQuest(10523, ["frostvalgala", UseableMonsters[5], ClassType.Solo]);
    }
  }
  UnsungNecropolis() {
    if ((Core.isCompletedBefore(10535) || !Core.isSeasonalMapActive("unsungnecropolis"))) {
      return;
    }
    this.FrostvalGala();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Unsung Beast", "Unsung Knight", "Bone Dragonling", "Doom Figment", "Dracolich Blain", "Unsung Mage", "Dracolich Sole", "Unsung Warrior", "The Unsung"];
    if (!this.Story.QuestProgression(10526)) {
      Core.HuntMonsterQuest(10526, ["unsungnecropolis", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10527)) {
      Core.HuntMonsterQuest(10527, ["unsungnecropolis", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10528)) {
      Core.EnsureAccept(10528);
      Core.HuntMonster("unsungnecropolis", UseableMonsters[2], "Dragonling ID Tag", 3);
      Core.GetMapItem(15311, 1, "unsungnecropolis");
      Core.EnsureComplete(10528);
    }
    if (!this.Story.QuestProgression(10529)) {
      this.Story.MapItemQuest(10529, "unsungnecropolis", 15312);
      Core.HuntMonsterQuest(10529, ["unsungnecropolis", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10530)) {
      Core.HuntMonsterQuest(10530, ["unsungnecropolis", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10531)) {
      this.Story.MapItemQuest(10531, "unsungnecropolis", 15313);
      Core.HuntMonsterQuest(10531, ["unsungnecropolis", UseableMonsters[5], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10532)) {
      Core.HuntMonsterQuest(10532, ["unsungnecropolis", UseableMonsters[6], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10533)) {
      this.Story.MapItemQuest(10533, [[15314, 6, "unsungnecropolis"], [15315, 1, "unsungnecropolis"]]);
    }
    if (!this.Story.QuestProgression(10534)) {
      this.Story.MapItemQuest(10534, "unsungnecropolis", 15316);
      Core.HuntMonsterQuest(10534, ["unsungnecropolis", UseableMonsters[7], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10535)) {
      Core.HuntMonsterQuest(10535, ["unsungnecropolis", UseableMonsters[8], ClassType.Solo]);
    }
  }
  DragonFrostval() {
    if ((Core.isCompletedBefore(10983) || !Core.isSeasonalMapActive("dragonfrostval"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Black Ice Dragon", "Brightfrost Wyvern", "Dark DragonMaster", "DragonMaster Auriga", "Dragonseeker", "Hateful Dracolich", "Ice Dracolich", "Rowdy Baby Dragon"];
    if (!this.Story.QuestProgression(10974)) {
      this.Story.KillQuest(10974, "dragonfrostval", UseableMonsters[1]);
    }
    if (!this.Story.QuestProgression(10975)) {
      this.Story.MapItemQuest(10975, "dragonfrostval", 16485);
      this.Story.KillQuest(10975, "dragonfrostval", UseableMonsters[7]);
    }
    if (!this.Story.QuestProgression(10976)) {
      this.Story.MapItemQuest(10976, "dragonfrostval", 16486, 6);
    }
    if (!this.Story.QuestProgression(10977)) {
      Core.EnsureAccept(10977);
      Core.HuntMonster("dragonfrostval", UseableMonsters[7], "Drool-soaked Present", 4);
      Core.HuntMonster("dragonfrostval", UseableMonsters[1], "Frostbitten Present", 8);
      Core.EnsureComplete(10977);
    }
    if (!this.Story.QuestProgression(10978)) {
      this.Story.KillQuest(10978, "dragonfrostval", UseableMonsters[2]);
    }
    if (!this.Story.QuestProgression(10979)) {
      this.Story.KillQuest(10979, "dragonfrostval", UseableMonsters[4]);
    }
    if (!this.Story.QuestProgression(10980)) {
      this.Story.MapItemQuest(10980, "dragonfrostval", 16487, 4);
    }
    if (!this.Story.QuestProgression(10981)) {
      this.Story.KillQuest(10981, "dragonfrostval", UseableMonsters[6]);
    }
    if (!this.Story.QuestProgression(10982)) {
      this.Story.KillQuest(10982, "dragonfrostval", UseableMonsters[5]);
    }
    if (!this.Story.QuestProgression(10983)) {
      Core.EnsureAccept(10983);
      Core.HuntMonster("dragonfrostval", UseableMonsters[0], "Black Ice Dragon Defeated", 2);
      Core.HuntMonster("dragonfrostval", UseableMonsters[3], "Auriga Defeated", 1);
      Core.EnsureComplete(10983);
    }
  }
  CapellaPeak() {
    if ((Core.isCompletedBefore(10995) || !Core.isSeasonalMapActive("capellapeak"))) {
      return;
    }
    this.DragonFrostval();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Black Dracolich Head", "Dark DragonMaster", "Dracolich Gasha", "Dracolich Haedus", "Dracolich Kalinan", "Dracolich Saclateni", "Dragonlord", "DragonMaster Auriga", "Dragonseeker", "Frigid Dracolich"];
    if (!this.Story.QuestProgression(10986)) {
      this.Story.KillQuest(10986, "capellapeak", UseableMonsters[8]);
    }
    if (!this.Story.QuestProgression(10987)) {
      this.Story.KillQuest(10987, "capellapeak", UseableMonsters[1]);
    }
    if (!this.Story.QuestProgression(10988)) {
      Core.EnsureAccept(10988);
      Core.HuntMonster("capellapeak", UseableMonsters[8], "Dragonsbane Cure", 6);
      Core.HuntMonster("capellapeak", UseableMonsters[1], "Safety Shackle", 6);
      Core.EnsureComplete(10988);
    }
    if (!this.Story.QuestProgression(10989)) {
      this.Story.KillQuest(10989, "capellapeak", UseableMonsters[6]);
    }
    if (!this.Story.QuestProgression(10990)) {
      this.Story.KillQuest(10990, "capellapeak", UseableMonsters[9]);
    }
    if (!this.Story.QuestProgression(10991)) {
      this.Story.MapItemQuest(10991, "capellapeak", [16501, 16502, 16503, 16504]);
    }
    if (!this.Story.QuestProgression(10992)) {
      this.Story.KillQuest(10992, "capellapeak", UseableMonsters[6]);
    }
    if (!this.Story.QuestProgression(10993)) {
      Core.EnsureAccept(10993);
      Core.HuntMonster("capellapeak", UseableMonsters[2], "Gasha\u0027s Skull", 1);
      Core.HuntMonster("capellapeak", UseableMonsters[3], "Haedus\u0027 Skull", 1);
      Core.EnsureComplete(10993);
    }
    if (!this.Story.QuestProgression(10994)) {
      Core.EnsureAccept(10994);
      Core.HuntMonster("capellapeak", UseableMonsters[5], "Saclateni\u0027s Skull", 1);
      Core.HuntMonster("capellapeak", UseableMonsters[4], "Kalinan\u0027s Skull", 1);
      Core.EnsureComplete(10994);
    }
    if (!this.Story.QuestProgression(10995)) {
      Core.EnsureAccept(10995);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("capellapeak", "r10", "Bottom", "*", "Black Ice Dracolich Defeated", 5);
      Core.KillMonster("capellapeak", "r10", "Bottom", "*", "DragonMaster Auriga Defeated", 1);
      Core.EnsureComplete(10995);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreFrostvale();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
