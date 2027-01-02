// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/Story/CoreFriday13th.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreFriday13th = globalThis.CoreFriday13th = class CoreFriday13th {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  Friday13thCheck(caller = "") {
    let isMemberOrFriday13th = ((((({}).DayOfWeek === DayOfWeek.Friday) && (DateTime.Now.Day >= 5))) || Core.IsMember);
    if (isMemberOrFriday13th) {
      return true;
    } else {
      if (!isMemberOrFriday13th) {
        Core.Logger(`You must be a Member or wait until a week before Friday the 13th to complete ${caller}`);
      }
    }
    return false;
  }
  ScriptMain(bot) {
    return Core.RunCore();
  }
  CompleteFriday13th() {
    if (!this.Friday13thCheck()) {
      Core.Logger("Friday the 13th not active yet");
      return;
    }
    this.Skullpunch();
    this.Lowe();
    this.Saloonfront();
    this.Firehouse();
    this.Sleezter();
    this.Neverhub();
    this.Battledoom();
    this.Wormhole();
    this.Crownsreachfxiii();
    this.Gonnagetcha();
    this.Greymoor();
    this.Puzzlebox();
    this.Splatterwar();
    this.Deadfly();
    this.Oddities();
    this.BlackMaze();
  }
  Skullpunch() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(3119)) {
      Core.Logger("[Skullpunch] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3097, "Skullpunch", "Fishbones");
    this.Story.MapItemQuest(3098, "Skullpunch", 1990);
    this.Story.KillQuest(3099, "Skullpunch", "Fishbones");
    this.Story.KillQuest(3100, "Vampirates", "Creepy Bat");
    this.Story.KillQuest(3101, "Vampirates", "Creepy Bat");
    this.Story.KillQuest(3102, "Vampirates", "Vampirate");
    if (!this.Story.QuestProgression(3103)) {
      Core.EnsureAccept(3103);
      Core.HuntMonster("vampirates", "Creepy Bat", "Vampire Bat Staked", 4);
      Core.HuntMonster("vampirates", "Vampirate", "Vampirate Staked", 4);
      Core.EnsureComplete(3103);
    }
    this.Story.MapItemQuest(3104, "Vampirates", 1959);
    this.Story.KillQuest(3105, "Vampirates", "Stranglerfish");
    if (!this.Story.QuestProgression(3106)) {
      Core.EnsureAccept(3106);
      Core.HuntMonster("Vampirates", "Murderaconian", "Murderaconian Slain", 5);
      Core.HuntMonster("Vampirates", "Vampirate", "Vampirate Slain", 5);
      Core.HuntMonster("Vampirates", "Vampirate", "Multi-Purpose Ship Widget");
      Core.EnsureComplete(3106);
      Bot.Sleep(200);
    }
    this.Story.KillQuest(3107, "Vampirates", "Bracken Kraken");
    this.Story.KillQuest(3108, "Vampirates", "Vampirate");
    this.Story.MapItemQuest(3109, "TreasureIsland", [1986, 1987, 1988, 1989]);
    this.Story.MapItemQuest(3110, "TreasureIsland", 1958);
    this.Story.KillQuest(3111, "TreasureIsland", "Captain Von Poach");
    if (Core.IsMember) {
      if (!this.Story.QuestProgression(3114)) {
        Core.EnsureAccept(3114);
        Core.HuntMonster("skullpunch", "Fishbones", "Thin Fishbone Bone");
        Core.HuntMonster("skullpunch", "Vampirate", "Scrap o\u0027 Fabric", 8);
        Core.EnsureComplete(3114);
      }
      if (!this.Story.QuestProgression(3115)) {
        Core.EnsureAccept(3115);
        Core.HuntMonster("skullpunch", "Fishbones", "Dented Footlocker");
        Core.HuntMonster("skullpunch", "Fishbones", "Wooden Crate");
        Core.HuntMonster("skullpunch", "Fishbones", "Small Chest");
        Core.HuntMonster("skullpunch", "Fishbones", "Half-Empty Barrel");
        Core.EnsureComplete(3115);
      }
      this.Story.KillQuest(3116, "Skullpunch", "Fishbones");
      if (!this.Story.QuestProgression(3117)) {
        Core.EnsureAccept(3117);
        Core.HuntMonster("Skullpunch", "Shelleton", "Turtle Meat", 10);
        Core.HuntMonster("Skullpunch", "Fishwing", "Fish Oil", 5);
        Core.EnsureComplete(3117);
      }
      this.Story.KillQuest(3118, "Skullpunch", "Shelleton");
      this.Story.KillQuest(3119, "ChaosKraken", "Chaos Kraken");
    }
  }
  Lowe() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(763)) {
      Core.Logger("[Lowe] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(750);
    this.Story.KillQuest(751, "Brain", "Slimed Girl");
    this.Story.KillQuest(752, "Brain", "Slimed Boy");
    this.Story.KillQuest(753, "Brain", "Brain Slurper");
    this.Story.MapItemQuest(754, "Brain", 132);
    this.Story.KillQuest(755, "Brain", "Slimed Girl");
    this.Story.ChainQuest(756);
    if (!this.Story.QuestProgression(757)) {
      Core.EnsureAccept(757);
      Core.HuntMonster("ebildread", "Pink Ghostly Sheet", "Lowe-anomicon Chapter 2");
      Core.HuntMonster("ebildread", "Pink Ghostly Sheet", "Lowe-anomicon Chapter 3");
      Core.HuntMonster("ebildread", "Pink Ghostly Sheet", "Lowe-anomicon Chapter 4");
      Core.HuntMonster("ebildread", "Pink Ghostly Sheet", "Lowe-anomicon Chapter 5");
      Core.HuntMonster("ebildread", "Pink Ghostly Sheet", "Lowe-anomicon Chapter 6");
      Core.HuntMonster("ebildread", "Pink Ghostly Sheet", "Lowe-anomicon Chapter 1");
      Core.EnsureComplete(757);
    }
    if (!this.Story.QuestProgression(758)) {
      Core.EnsureAccept(758);
      Core.HuntMonster("ebildread", "Pink Skeletal Soldier", "Lowe-anomicon Chapter 7");
      Core.HuntMonster("ebildread", "Pink Skeletal Soldier", "Lowe-anomicon Chapter 8");
      Core.HuntMonster("ebildread", "Pink Skeletal Soldier", "Lowe-anomicon Chapter 9");
      Core.HuntMonster("ebildread", "Pink Skeletal Soldier", "Lowe-anomicon Chapter 10");
      Core.HuntMonster("ebildread", "Pink Skeletal Soldier", "Lowe-anomicon Chapter 11");
      Core.HuntMonster("ebildread", "Pink Skeletal Soldier", "Lowe-anomicon Chapter 12");
      Core.EnsureComplete(758);
    }
    this.Story.KillQuest(759, "Ebildread", "Jay Sun");
    this.Story.KillQuest(760, "Ebildread", "Pink Hand");
    this.Story.ChainQuest(761);
    this.Story.ChainQuest(762);
    this.Story.ChainQuest(763);
    this.Story.KillQuest(764, "SuperLowe", "Super Lowe-Viathan");
  }
  Saloonfront() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(1057)) {
      Core.Logger("[Saloonfront] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(1042);
    this.Story.MapItemQuest(1043, "Fivesaloon", 406);
    this.Story.KillQuest(1044, "Fivesaloon", "Bulletless Bandit");
    this.Story.MapItemQuest(1045, "Fivesaloon", 407);
    this.Story.KillQuest(1046, "Fivesaloon", "Storagebox");
    this.Story.KillQuest(1047, "Fivesaloon", "Bulletless Bandit");
    this.Story.MapItemQuest(1048, "Fivesaloon", 408);
    this.Story.KillQuest(1049, "Fivesaloon", "One-Armed Bandit");
    this.Story.MapItemQuest(1050, "Train", 409);
    this.Story.KillQuest(1051, "Train", "Ghostly Conductor");
    this.Story.MapItemQuest(1052, "Train", 410);
    this.Story.KillQuest(1053, "Train", "Coal Ghoul");
    this.Story.MapItemQuest(1054, "Blackstone", 411, 12);
    this.Story.MapItemQuest(1055, "Blackstone", 412, 12);
    this.Story.KillQuest(1056, "Blackstone", "Necrosian Soldier");
    this.Story.KillQuest(1057, "Blackstone", "Yahorneth");
  }
  Firehouse() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(1564)) {
      Core.Logger("[Firehouse] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1552)) {
      Core.EnsureAccept(1552);
      Core.HuntMonster("firetown", "Fire Elemental", "Charyi\u0027s Garnet Bead");
      Core.HuntMonster("firetown", "Fire Elemental", "Yans\u0027 Charred Spade Handle");
      Core.HuntMonster("firetown", "Fire Elemental", "Kierk\u0027s Missing Gear");
      Core.EnsureComplete(1552);
    }
    this.Story.KillQuest(1553, "FireTown", "Fire Elemental");
    this.Story.MapItemQuest(1554, "FireTown", 790, 10);
    this.Story.KillQuest(1555, "FireRiver", "Swamp Thing");
    this.Story.KillQuest(1556, "FireRiver", "Lava Bat");
    this.Story.MapItemQuest(1557, "FireRiver", 792, 10);
    this.Story.KillQuest(1558, "FireTunnel", "Volcanic Ash Imp");
    this.Story.MapItemQuest(1559, "FireTunnel", 791, 10);
    this.Story.KillQuest(1560, "FireTunnel", "Elder Magma Wyrm");
    this.Story.ChainQuest(1561);
    this.Story.KillQuest(1562, "FireTunnel", "Elder Magma Wyrm");
    if (!this.Story.QuestProgression(1563)) {
      Core.EnsureAccept(1563);
      Core.HuntMonster("firetown", "Obsidian Golem", "Heart of Stone", 5);
      Core.HuntMonster("firetown", "Fire Spirit", "Fiery Will", 5);
      Core.HuntMonster("fireriver", "Loup-Garou", "Primal Spirit", 5);
      Core.EnsureComplete(1563);
    }
    this.Story.KillQuest(1564, "FireTown", "Burnt Tree");
  }
  Sleezter() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(1972)) {
      Core.Logger("[Sleezter] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1961, "Sleezter", "BunnyMinion");
    this.Story.KillQuest(1962, "Sleezter", "BunnyMinion");
    this.Story.MapItemQuest(1963, "Sleezter", 973, 6);
    this.Story.MapItemQuest(1964, "Sleezter", 974);
    this.Story.KillQuest(1965, "Sleezter", "BunnyMinion");
    this.Story.MapItemQuest(1966, "Sleezter", 975);
    this.Story.KillQuest(1967, "Sleezter", "BunnyMinion");
    this.Story.KillQuest(1968, "Sleezter", "Sleezter Bunny");
    this.Story.MapItemQuest(1969, "Sleezter", 976, 6);
    this.Story.KillQuest(1970, "Sleezter", "BunnyMinion");
    this.Story.MapItemQuest(1971, "Sleezter", 977);
    this.Story.MapItemQuest(1972, "Sleezter", 978);
    this.Story.ChainQuest(2021);
  }
  Neverhub() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(2234)) {
      Core.Logger("[Neverhub] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2222, "neverlore", 1315);
    this.Story.KillQuest(2223, "neverlore", "Whablobble");
    this.Story.KillQuest(2224, "Neverworld", "Spid-Squider");
    this.Story.MapItemQuest(2225, "Neverworld", 1316, 10);
    this.Story.KillQuest(2225, "Neverworld", "Snackistopheles");
    if (!this.Story.QuestProgression(2226)) {
      Core.EnsureAccept(2226);
      Core.HuntMonster("Neverworld", "Fishizzle", "Answer 5");
      Core.HuntMonster("Neverworld", "Spid-Squider", "Answer 4");
      Core.HuntMonster("Neverworld", "Spid-Squider", "Answer 2");
      Core.HuntMonster("Neverworld", "Snackistopheles", "Answer 1");
      Core.HuntMonster("Neverworld", "Snackistopheles", "Answer 3");
      this.Story.MapItemQuest(2226, "Neverworld", 1317);
    }
    this.Story.MapItemQuest(2227, "Neverworld", 1318, 5);
    this.Story.MapItemQuest(2227, "Neverworld", 1326);
    this.Story.MapItemQuest(2228, "Neverworld", 1321);
    this.Story.KillQuest(2229, "Neverworld", "Generator");
    this.Story.MapItemQuest(2230, "Neverworld", 1319);
    this.Story.KillQuest(2230, "Neverworld", "Fishizzle");
    this.Story.KillQuest(2231, "Neverworld", "Kennel Door");
    this.Story.MapItemQuest(2232, "Neverworld", 1320, 10);
    this.Story.KillQuest(2233, "Neverworld", "Fishizzle");
    this.Story.ChainQuest(2234);
  }
  Battledoom() {
    const __self = this;
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.CheckInventory("Cursed Mirror of Enutrof")) {
      Core.Logger("[Battledoom] Complete.");
      return;
    }
    this.Story.LegacyQuestManager(QuestLogic, 4648, 4649, 4650, 4651, 4652, 4653, 4654, 4655, 4656);
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4648:
          Core.HuntMonster("Battledoom", "Shadow Slime", "Shadow Slime Defeated", 5);
          Core.HuntMonster("Battledoom", "Shadow Flying Eye", "Shadow Eyeball Defeated", 3);
          break;
        case 4649:
          Core.HuntMonster("Battledoom", "Shadow Skelly", "Necronomicon Page", 6);
          break;
        case 4650:
          Core.HuntMonster("Battledoom", "Shadow Skelly", "Mirror Fragment Retrieved");
          break;
        case 4651:
          Core.GetMapItem(3976, 1, "necropolis");
          Core.HuntMonster("Battledoom", "Shadow Skelly", "Shadow Skeletons Defeated", 13);
          break;
        case 4652:
          Core.HuntMonster("NecroCavern", "Shadow Imp", "Mirror Fragment Found");
          Core.HuntMonster("NecroCavern", "ShadowStone Elemental", "Mirror Fragment Located");
          break;
        case 4653:
          Core.GetMapItem(3975, 1, "battleoff");
          Core.HuntMonster("Battleoff", "Evil Moglin", "Evil Moglin Defeated", 3);
          break;
        case 4654:
          Core.HuntMonster("Underworld", "Undead Legend", "Mirror Fragment Obtained");
          Core.HuntMonster("Underworld", "Klunk", "Mirror Fragment Acquired");
          break;
        case 4655:
          Core.HuntMonster("CelestialRealm", "Shadow Beast", "Final Mirror Fragment Found");
          break;
        case 4656:
          Core.HuntMonster("Battledoom", "Shadow Skelly", "Shadow Skeleton Defeated", 5);
          Core.HuntMonster("Battledoom", "Shadow Slime", "Shadow Slime Defeated", 5);
          Core.HuntMonster("Battledoom", "Shadow Flying Eye", "Shadow Eyeball Defeated", 5);
          Core.HuntMonster("Battledoom", "Shadow Beast", "Shadow Beast Defeated", 5);
          break;
      }
    }
  }
  Wormhole() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(5066)) {
      Core.Logger("[Wormhole] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5051)) {
      Core.EnsureAccept(5051);
      Core.HuntMonster("wormhole", "Goth Girl", "Goth Girl Gas Masked", 4);
      Core.HuntMonster("wormhole", "Vamp Boy", "Vampire Boy Gas Masked", 4);
      Core.EnsureComplete(5051);
    }
    this.Story.MapItemQuest(5052, "Wormhole", [4420, 4421, 4422]);
    this.Story.KillQuest(5052, "Wormhole", "Deadshirt");
    this.Story.KillQuest(5053, "Wormhole", "Cursed Alien");
    this.Story.MapItemQuest(5054, "Wormhole", [4423, 4424, 4425, 4426]);
    if (!this.Story.QuestProgression(5055)) {
      Core.EnsureAccept(5055);
      Core.HuntMonster("wormhole", "Undead Astronaut", "Teleporter Passcode");
      Core.HuntMonster("wormhole", "Undead Astronaut", "Undead Astronaut Defeated", 6);
      Core.EnsureComplete(5055);
    }
    this.Story.KillQuest(5056, "Wormhole", "Xenodog");
    this.Story.KillQuest(5057, "Wormhole", "Green Trobbolier");
    this.Story.MapItemQuest(5058, "Wormhole", 4428);
    this.Story.KillQuest(5059, "Wormhole", "Space Horror");
    this.Story.MapItemQuest(5060, "Wormhole", 4427, 6);
    this.Story.KillQuest(5060, "Wormhole", "Volatile Current");
    if (!this.Story.QuestProgression(5061)) {
      Core.EnsureAccept(5061);
      Core.KillMonster("Wormhole", "r5", "left", "Red Trobbolier", "Trobbolier Punted", 4);
      Core.EnsureComplete(5061);
    }
    if (!this.Story.QuestProgression(5062)) {
      Core.EnsureAccept(5062);
      Core.HuntMonster("wormhole", "Stormslasher", "Slasher Transmission", 3);
      Core.HuntMonster("wormhole", "Undead Space Marine", "Marine Transmission", 3);
      Core.EnsureComplete(5062);
    }
    this.Story.KillQuest(5063, "Wormhole", "Stormslasher");
    this.Story.KillQuest(5064, "Wormhole", "Guardian");
    if (!this.Story.QuestProgression(5065)) {
      Core.EnsureAccept(5065);
      Core.HuntMonster("wormhole", "Space Ghost", "Space Ghost Exorcised", 5);
      Core.HuntMonster("wormhole", "Singularity", "Singularity Destroyed", 5);
      Core.EnsureComplete(5065);
    }
    this.Story.KillQuest(5066, "Wormhole", "Trobbolegion");
  }
  Crownsreachfxiii() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(5646)) {
      Core.Logger("[Crownsreachfxiii] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5637, "CrownsReachFXIII", 5115, 8);
    this.Story.KillQuest(5637, "CrownsReachFXIII", "Blood Maggot");
    if (!this.Story.QuestProgression(5639)) {
      Core.EnsureAccept(5639);
      Core.GetMapItem(5114, 1, "Safiria");
      Core.HuntMonster("safiria", "Albino Bat ", "Scraps of Velvet", 8);
      Core.EnsureComplete(5639);
    }
    this.Story.KillQuest(5640, "BattleUnderA", "Skeletal Fire Mage");
    this.Story.MapItemQuest(5641, "CrownsReachFXIII", 5116);
    this.Story.KillQuest(5641, "CrownsReachFXIII", "Vampire Bat");
    this.Story.KillQuest(5642, "CrownsReachFXIII", "Eldritch Parasite");
    this.Story.KillQuest(5643, "CrownsReachFXIII", "Panicking Villager");
    this.Story.KillQuest(5644, "CrownsReachFXIII", "Crawling Ooze");
    this.Story.KillQuest(5645, "CrownsReachFXIII", "Crawling Ooze");
    this.Story.KillQuest(5646, "CrownsReachFXIII", "Shub-Hathrys");
  }
  Gonnagetcha() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(6269)) {
      Core.Logger("[Gonnagetcha] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6259, "Gonnagetcha", 5735);
    this.Story.KillQuest(6259, "Gonnagetcha", "Vengeful Ghost");
    this.Story.MapItemQuest(6260, "Gonnagetcha", 5736, 3);
    this.Story.KillQuest(6260, "Gonnagetcha", "Restless Spirit");
    this.Story.MapItemQuest(6261, "Gonnagetcha", 5737);
    this.Story.KillQuest(6261, "Gonnagetcha", "Restless Spirit");
    this.Story.MapItemQuest(6262, "Gonnagetcha", [5738, 5739]);
    if (!this.Story.QuestProgression(6263)) {
      Core.EnsureAccept(6263);
      Core.HuntMonster("gonnagetcha", "Murkonian", "Murkonian Slain", 10);
      Core.HuntMonster("gonnagetcha", "Murkonian", "Black Knights Cabin Key");
      Core.EnsureComplete(6263);
    }
    this.Story.MapItemQuest(6264, "Gonnagetcha", [5740, 5741]);
    this.Story.KillQuest(6264, "Gonnagetcha", "Black Knight Spirit");
    this.Story.MapItemQuest(6265, "Gonnagetcha", [5742, 5743]);
    this.Story.MapItemQuest(6266, "Gonnagetcha", 5744, 6);
    this.Story.KillQuest(6266, "Gonnagetcha", "Shrade Cultist");
    this.Story.KillQuest(6267, "Gonnagetcha", "Bride of Shrade");
    this.Story.KillQuest(6268, "Gonnagetcha", "Shrade");
    if (!this.Story.QuestProgression(6269)) {
      Core.EnsureAccept(6269);
      Core.HuntMonster("gonnagetcha", "Shrade Cultist", "Cultist Cleared", 6);
      Core.HuntMonster("gonnagetcha", "Vengeful Ghost", "Ghost Gone", 2);
      Core.EnsureComplete(6269);
    }
  }
  Greymoor() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(6420)) {
      Core.Logger("[Greymoor] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6409)) {
      Core.EnsureAccept(6409);
      Core.HuntMonster("greymoor", "Auto Gremlin", "Jack");
      Core.HuntMonster("greymoor", "Auto Gremlin", "Air Pump");
      Core.HuntMonster("greymoor", "Auto Gremlin", "Tire Patch");
      Core.EnsureComplete(6409);
    }
    this.Story.KillQuest(6410, "Greymoor", "Oil Elemental");
    this.Story.KillQuest(6411, "Greymoor", "Huge Auto Gremlin");
    this.Story.KillQuest(6412, "Greymoor", "Energy Elemental");
    this.Story.MapItemQuest(6413, "Greymoor", 5912, 5);
    this.Story.KillQuest(6414, "Greymoor", "Spooky Treeant");
    this.Story.MapItemQuest(6415, "Greymoor", [5913, 5914]);
    this.Story.KillQuest(6416, "Greymoor", "Spooky Treeant");
    this.Story.KillQuest(6421, "Greymoor", "Spooky Treeant");
    this.Story.MapItemQuest(6417, "Greymoor", 5915);
    this.Story.MapItemQuest(6418, "Greymoor", 5916, 5);
    this.Story.MapItemQuest(6419, "Greymoor", 5917, 4);
    this.Story.KillQuest(6420, "Greymoor", "Shrade");
  }
  Puzzlebox() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(7399)) {
      Core.Logger("[Puzzlebox] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7394, "PuzzleBox", "Bones of the Doomed");
    if (!this.Story.QuestProgression(7395)) {
      Core.EnsureAccept(7395);
      Core.HuntMonsterMapID("PuzzleBox", 13, "Blackened Heart");
      Core.EnsureComplete(7395);
    }
    if (!this.Story.QuestProgression(7396)) {
      Core.EnsureAccept(7396);
      Core.HuntMonsterMapID("PuzzleBox", 14, "Ancient Athame");
      Core.EnsureComplete(7396);
    }
    if (!this.Story.QuestProgression(7397)) {
      Core.EnsureAccept(7397);
      Core.HuntMonsterMapID("PuzzleBox", 15, "Withered Hand");
      Core.EnsureComplete(7397);
    }
    this.Story.KillQuest(7398, "PuzzleBox", "Bones of the Doomed");
    this.Story.MapItemQuest(7399, "PuzzleBox", 7165);
  }
  Splatterwar() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(7407)) {
      Core.Logger("[Splatterwar] Complete.");
      return;
    }
    this.Puzzlebox();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7400, "SplatterWarDage", "Bladehands");
    this.Story.KillQuest(7402, "SplatterWarDage", "Bladehands");
    this.Story.KillQuest(7404, "SplatterWarDage", "Bladehands");
    this.Story.KillQuest(7406, "SplatterWarDage", "Shrade");
    this.Story.KillQuest(7401, "SplatterWarShrade", "Legion Maw");
    this.Story.KillQuest(7403, "SplatterWarShrade", "Legion Maw");
    this.Story.KillQuest(7405, "SplatterWarShrade", "Legion Maw");
    this.Story.KillQuest(7407, "SplatterWarShrade", "Dage The Evil");
  }
  Deadfly() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(8232)) {
      Core.Logger("[Deadfly] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8217, "Deadfly", "Grave Flies");
    this.Story.MapItemQuest(8218, "Deadfly", 8766, 8);
    this.Story.MapItemQuest(8219, "Deadfly", 8767, 7);
    this.Story.KillQuest(8219, "Deadfly", "Skeletal Minion");
    this.Story.KillQuest(8220, "Deadfly", "Gutripper");
    this.Story.KillQuest(8221, "Deadfly", "Skeletal Mage");
    this.Story.MapItemQuest(8222, "Deadfly", 8768);
    this.Story.KillQuest(8223, "Deadfly", "Grave Flies");
    this.Story.MapItemQuest(8224, "Deadfly", [8769, 8770]);
    this.Story.MapItemQuest(8225, "Deadfly", 8771);
    this.Story.KillQuest(8225, "Deadfly", "Skeletal Mage");
    this.Story.KillQuest(8226, "Deadfly", "Deadfly");
    this.Story.KillQuest(8227, "Deadfly", "Skeletal Minion");
    if (!this.Story.QuestProgression(8228)) {
      Core.EnsureAccept(8228);
      Core.HuntMonster("deadfly", "Skeletal Mage", "Fresh Soul", 8, false);
      Core.GetMapItem(8772, 1, "deadfly");
      Core.EnsureComplete(8228);
    }
    this.Story.KillQuest(8229, "RotFinger", "Lost Soul");
    this.Story.MapItemQuest(8230, "RotFinger", 8773, 5);
    this.Story.KillQuest(8230, "RotFinger", "Blade Master");
    this.Story.MapItemQuest(8231, "RotFinger", 8774, 10);
    this.Story.KillQuest(8232, "RotFinger", "Rotfinger");
  }
  Oddities() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(8667)) {
      Core.Logger("[Oddities] Complete.");
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8654)) {
      Core.EnsureAccept(8654);
      Core.KillMonster("Oddities", "Enter", "Spawn", "*", "Cursed Artifact Slain", 13);
      Core.EnsureComplete(8654);
    }
    this.Story.MapItemQuest(8655, "Oddities", 10149);
    this.Story.MapItemQuest(8656, "Oddities", 10150, 4);
    this.Story.MapItemQuest(8656, "Oddities", 10151);
    this.Story.KillQuest(8656, "Oddities", "Cursed Doll-Head");
    this.Story.KillQuest(8657, "Oddities", "Writing Desk");
    this.Story.MapItemQuest(8658, "Oddities", 10152);
    this.Story.MapItemQuest(8658, "Oddities", 10153, 2);
    this.Story.MapItemQuest(8658, "Oddities", 10154);
    this.Story.KillQuest(8658, "Oddities", ["Cursed Curio", "Gothic Chest", "Oddity Swarm"]);
    this.Story.KillQuest(8659, "Oddities", "Creepy Baby");
    if (!this.Story.QuestProgression(8660)) {
      Core.EnsureAccept(8660);
      Core.HuntMonster("oddities", "Oddity Swarm", "Black Slime Glob", 5);
      Core.HuntMonster("oddities", "Cursed Doll-Head", "Dried Ectoplasm", 5);
      Core.EnsureComplete(8660);
    }
    this.Story.MapItemQuest(8661, "Oddities", 10155, 6);
    this.Story.KillQuest(8662, "Oddities", "Opera Glasses");
    if (!this.Story.QuestProgression(8663)) {
      Core.EnsureAccept(8663);
      Core.HuntMonster("Oddities", "Cursed Curio", "Bow Tie");
      Core.HuntMonster("Oddities", "Creepy Baby", "Button Eye", 2);
      Core.HuntMonster("Oddities", "Dready Bear", "Party Hat");
      Core.HuntMonster("Oddities", "Dready Bear", "Fur Scrap", 6);
      Core.EnsureComplete(8663);
    }
    this.Story.KillQuest(8664, "Oddities", "Dready Bear");
    this.Story.MapItemQuest(8665, "Oddities", 10156);
    this.Story.KillQuest(8666, "Oddities", "Cursed Spirit");
    if (!this.Story.QuestProgression(8667, false, "All")) {
      Core.EnsureAccept(8667);
      Core.HuntMonster("oddities", "Cursed Spirit", "Doll Eyes", 7);
      Core.HuntMonster("oddities", "Cursed Curio ", "Chipped Wood", 7);
      Core.HuntMonster("oddities", "Creepy Baby", "Fuzz Tuff", 7);
      Core.EnsureComplete(8667);
    }
  }
  BlackMaze() {
    if (!this.Friday13thCheck()) {
      Core.Logger((!Core.isSeasonalMapActive("blackmaze") ? "seasonal maps not available" : "Friday the 13th not active yet"));
      return;
    }
    if (Core.isCompletedBefore(9055)) {
      Core.Logger("[BlackMaze] Complete.");
      return;
    }
    this.Story.MapItemQuest(9045, "blackmaze", 11085);
    this.Story.KillQuest(9045, "blackmaze", "Globlin");
    this.Story.MapItemQuest(9046, "blackmaze", 11086, 2);
    this.Story.MapItemQuest(9046, "blackmaze", 11087);
    this.Story.KillQuest(9047, "blackmaze", "Shadow Demon");
    this.Story.MapItemQuest(9048, "blackmaze", 11088);
    this.Story.MapItemQuest(9048, "blackmaze", 11089, 3);
    this.Story.KillQuest(9048, "blackmaze", "Screamon");
    this.Story.MapItemQuest(9049, "blackmaze", 11090, 2);
    this.Story.KillQuest(9049, "blackmaze", "Screamon");
    this.Story.MapItemQuest(9050, "blackmaze", 11091, 4);
    this.Story.KillQuest(9050, "blackmaze", "Possessed Bones");
    this.Story.MapItemQuest(9051, "blackmaze", 11092, 2);
    this.Story.KillQuest(9051, "blackmaze", "Shadow Demon");
    this.Story.KillQuest(9052, "blackmaze", "Vi\u0027eel Dreaddacovra");
    if (!this.Story.QuestProgression(9053)) {
      Core.EnsureAccept(9053);
      Core.HuntMonster("blackmaze", "Screamon", "Screamon Defeated", 5);
      Core.HuntMonster("blackmaze", "Globlin", "Globlin Defeated", 5);
      Core.HuntMonster("blackmaze", "Shadow Demon", "Shadows Defeated", 5);
      Core.EnsureComplete(9053);
    }
    this.Story.MapItemQuest(9054, "blackmaze", 11093);
    this.Story.KillQuest(9054, "blackmaze", "Possessed Bones");
    this.Story.KillQuest(9055, "blackmaze", "Shadow Fernando");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreFriday13th();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
