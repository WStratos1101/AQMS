// Transpiled by AQMS Roslyn AST Transpiler from Story/ThroneofDarkness/CoreToD.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");

var CoreToD = globalThis.CoreToD = class CoreToD {
  constructor() {
    this.doAll = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  CompleteToD(SkipDPRepStorys = false) {
    let questIDs = [4992, 5050, 5108, 5120, 5154, 5165, 5187, 5212, 5313, 5332, 5434, 5451];
    if (Core.IsMember) {
      (questIDs = Array.from(questIDs.Concat([5010, 5022, 5083]) || []));
    }
    Core.EnsureLoad(questIDs);
    if ((questIDs || []).every((x => Core.isCompletedBefore(x)))) {
      return;
    }
    this.Story.PreLoad(this);
    (this.doAll = true);
    this.CastleofBones();
    this.BoneTowerAll();
    this.ParadoxPortal();
    this.DeepSpace();
    this.BaconCatFortress();
    this.LaserSharkInvasion();
    if (!SkipDPRepStorys) {
      this.DeathPit();
      this.DeathPitPVP();
    }
    this.ShiftingPyramid();
    this.FourthDimensionalPyramid();
    this.Yasaris();
    this.ShatterGlassMaze();
    this.TowerofMirrors();
    this.AntiqueShop();
    this.MysteriousDungeon();
  }
  CastleofBones() {
    if (Core.isCompletedBefore(4992)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Vaden - The DeathKnight: Castle of Bones");
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(4968, "bonecastle", "Undead Guard");
    this.Story.KillQuest(4969, "bonecastle", "Undead Guard");
    this.Story.KillQuest(4970, "bonecastle", "Undead Knight");
    if ((Bot.Player.Cell() !== "r4")) {
      Core.Jump("r4", "Left");
    }
    this.Story.KillQuest(4971, "bonecastle", "Fallen Deathknight");
    if (!this.Story.QuestProgression(4972)) {
      Core.EnsureAccept(4972);
      Core.GetMapItem(4342, 3, "bonecastle");
      Core.HuntMonster("bonecastle", "Fallen Deathknight", "Necrogem", 3);
      Core.EnsureComplete(4972);
    }
    this.Story.KillQuest(4973, "bonecastle", "Undead Waiter");
    if (!this.Story.QuestProgression(4974)) {
      Core.EnsureAccept(4974);
      Core.GetMapItem(4343, 2, "bonecastle");
      Core.GetMapItem(4344, 2, "bonecastle");
      Core.GetMapItem(4345, 3, "bonecastle");
      Core.HuntMonster("bonecastle", "Undead Knight", "Knight\u0027s Fork", 1);
      Core.EnsureComplete(4974);
    }
    this.Story.KillQuest(4975, "bonecastle", "Ghoul");
    this.Story.KillQuest(4976, "bonecastle", "The Butcher");
    this.Story.KillQuest(4977, "bonecastle", "Skeletal Warrior");
    if (!this.Story.QuestProgression(4978)) {
      Core.EnsureAccept(4978);
      Core.GetMapItems([[4346, 1], [4347, 1], [4348, 1]], "bonecastle");
      Core.HuntMonster("bonecastle", "Skeletal Warrior", "Warrior\u0027s Screwdriver", 1);
      Core.EnsureComplete(4978);
    }
    if (!this.Story.QuestProgression(4979)) {
      Core.EnsureAccept(4979);
      Core.GetMapItems([[4349, 1], [4350, 1], [4351, 1]], "bonecastle");
      Core.HuntMonster("bonecastle", "Skeletal Warrior", "Warrior\u0027s Dusting Rag", 1);
      Core.EnsureComplete(4979);
    }
    if (!this.Story.QuestProgression(4980)) {
      Core.EnsureAccept(4980);
      Core.GetMapItems([[4354, 1], [4355, 1]], "bonecastle");
      Core.HuntMonster("bonecastle", "Grateful Undead", "Song Request Ticket", 5);
      Core.HuntMonster("bonecastle", "That 70\u0027s Zombie", "Sweet Dancing Shoes", 2);
      Core.EnsureComplete(4980);
    }
    if (!this.Story.QuestProgression(4981)) {
      Core.EnsureAccept(4981);
      Core.KillMonster("bonecastle", "r8", "Left", "Skeletal Warrior", "Undead Humerus Bones", 5);
      Core.EnsureComplete(4981);
    }
    if (!this.Story.QuestProgression(4982)) {
      Core.EnsureAccept(4982);
      Core.KillMonster("bonecastle", "Enter", "Spawn", "Undead Guard", "Yellow, Green");
      Core.KillMonster("bonecastle", "r3", "Bottom", "Undead Knight", "Red, Red");
      Core.KillMonster("bonecastle", "r8", "Left", "Skeletal Warrior", "Blue, Green, Red");
      Core.EnsureComplete(4982);
    }
    this.Story.MapItemQuest(4983, "bonecastle", 4352);
    this.Story.MapItemQuest(4984, "bonecastle", 4353, 4);
    this.Story.KillQuest(4985, "bonecastle", "Turtle");
    if (!this.Story.QuestProgression(4986)) {
      Core.EnsureAccept(4986);
      Core.HuntMonster("bonecastle", "Turtle", "Dali\u0027s Bo", 1);
      Core.HuntMonster("bonecastle", "Turtle", "Basquiat\u0027s Sai", 2);
      Core.HuntMonster("bonecastle", "Turtle", "Warhol\u0027s Nunchaku", 1);
      Core.HuntMonster("bonecastle", "Turtle", "Picasso\u0027s Katanas", 2);
      Core.EnsureComplete(4986);
    }
    this.Story.KillQuest(4987, "bonecastle", "Snuggles, Torturer");
    if (!this.Story.QuestProgression(4988)) {
      Core.EnsureAccept(4988);
      Core.HuntMonster("bonecastle", "Jon Bones", "Jon Bones\u0027 Cape", 1);
      Core.HuntMonster("bonecastle", "Oberon Marrowtell", "Oberon Marrowtell\u0027s Armor", 1);
      Core.HuntMonster("bonecastle", "Baskerville", "Baskerville\u0027s Helmet", 1);
      Core.HuntMonster("bonecastle", "Knight of Lichens", "Knight of Lichens\u0027 Lance", 1);
      Core.EnsureComplete(4988);
    }
    this.Story.KillQuest(4989, "bonecastle", "Rot Tin Tin");
    if (!this.Story.QuestProgression(4990)) {
      Core.EnsureAccept(4990);
      Core.HuntMonster("bonecastle", "Undead Golden Knight", "Vaden\u0027s Gold", 50);
      Core.HuntMonster("bonecastle", "Undead Golden Knight", "Gold Skull", 10);
      Core.HuntMonster("bonecastle", "Undead Golden Knight", "Crystal Skull", 1);
      Core.EnsureComplete(4990);
    }
    if (!this.Story.QuestProgression(4991)) {
      Core.EnsureAccept(4991);
      Core.HuntMonster("bonecastle", "Undead Knight", "Knight Defeated", 5);
      Core.HuntMonster("bonecastle", "Skeletal Warrior", "Warrior Defeated", 5);
      Core.EnsureComplete(4991);
    }
    this.Story.KillQuest(4992, "bonecastle", "Vaden");
  }
  BoneTowerAll() {
    if ((!Core.IsMember || Core.isCompletedBefore(5022))) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Vaden - The DeathKnight: Bone Tower (Silver)");
    }
    this.Story.PreLoad(this);
    this.CastleofBones();
    this.Story.KillQuest(4996, "towersilver", "Flying Spyball");
    this.Story.KillQuest(4997, "towersilver", "Fallen Emperor Statue");
    if (!this.Story.QuestProgression(4999)) {
      Core.EnsureAccept(4999);
      Core.HuntMonster("towersilver", "Undead Guard", "Undead Guard Slain", 3);
      Core.HuntMonster("towersilver", "Undead Knight", "Undead Knight Slain", 3);
      Core.EnsureComplete(4999);
    }
    if (!this.Story.QuestProgression(4998)) {
      Core.EnsureAccept(4998);
      Core.HuntMonster("towersilver", "Fallen Deathknight", "Fallen Deathknight Slain", 3);
      Core.HuntMonster("towersilver", "Undead Warrior", "Undead Warrior Slain", 3);
      Core.EnsureComplete(4998);
    }
    if (!this.Story.QuestProgression(5000)) {
      Core.EnsureAccept(5000);
      Core.HuntMonster("towersilver", "Flying Spyball", "Sp-Eye Camera");
      Core.HuntMonster("towersilver", "Fallen Deathknight", "Deathknight\u0027s Axe");
      Core.HuntMonster("towersilver", "Undead Warrior", "Warrior\u0027s Shield");
      Core.HuntMonster("towersilver", "Undead Knight", "Knight\u0027s Helm");
      Core.HuntMonster("towersilver", "Undead Guard", "Guard\u0027s Skull");
      Core.EnsureComplete(5000);
    }
    this.Story.MapItemQuest(5001, "towersilver", [4368, 4369, 4370, 4371, 4372]);
    this.Story.MapItemQuest(5002, "towersilver", 4373, 3);
    this.Story.KillQuest(5003, "towersilver", "Bloody Scary");
    this.Story.KillQuest(5004, "towersilver", "Bone Creeper");
    this.Story.KillQuest(5005, "towersilver", "Ghoul");
    this.Story.MapItemQuest(5006, "towersilver", 4374, 5);
    this.Story.KillQuest(5007, "towersilver", "Undead Golden Knight");
    this.Story.KillQuest(5008, "towersilver", "Flester The Silver");
    if (!this.Story.QuestProgression(5009)) {
      Core.EnsureAccept(5009);
      Core.HuntMonster("towersilver", "Fallen Deathknight", "Chef Ramskull\u0027s Apron");
      Core.HuntMonster("towersilver", "Undead Knight", "Chef Ramskull\u0027s Hat");
      Core.HuntMonster("towersilver", "Undead Warrior", "Chef Ramskull\u0027s Cookbook");
      Core.HuntMonster("towersilver", "Ghoul", "Chef Ramskull\u0027s Spatula");
      Core.HuntMonster("towersilver", "Undead Guard", "Chef Ramskull\u0027s Skillet");
      Core.EnsureComplete(5009);
    }
    this.Story.KillQuest(5010, "towersilver", "Bloody Scary");
    this.Story.KillQuest(5011, "towergold", "Grim Souldier");
    this.Story.KillQuest(5012, "towergold", "Undead Golden Knight");
    this.Story.MapItemQuest(5013, "towergold", 4375, 5);
    this.Story.KillQuest(5013, "towergold", "Skullspider");
    this.Story.KillQuest(5014, "towergold", "Vampire Bat");
    this.Story.KillQuest(5015, "towergold", "Webbed Ghoul");
    this.Story.KillQuest(5016, "towergold", "Bone Widow");
    this.Story.KillQuest(5017, "towergold", "Book Maggot");
    this.Story.MapItemQuest(5018, "towergold", 4376, 6);
    this.Story.KillQuest(5018, "towergold", "Bone Creeper");
    this.Story.MapItemQuest(5019, "towergold", 4377, 3);
    if (!this.Story.QuestProgression(5020)) {
      Core.EnsureAccept(5020);
      Core.HuntMonster("towergold", "Undead Knight", "Undead Knight Noogied", 3);
      Core.HuntMonster("towergold", "Undead Guard", "Undead Guard Swirlied", 3);
      Core.EnsureComplete(5020);
    }
    this.Story.KillQuest(5021, "towergold", "Fallen Emperor Statue");
    this.Story.KillQuest(5022, "towergold", "Yurrod the Gold");
  }
  ParadoxPortal() {
    if (Core.isCompletedBefore(5050)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Xeven - The Time Assassin: Paradox Portal");
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(5034, "portalmaze", "Time Wraith");
    this.Story.KillQuest(5035, "portalmaze", "Heavy Lab Guard");
    this.Story.KillQuest(5036, "portalmaze", "Hatchling");
    this.Story.KillQuest(5037, "portalmaze", "Time Wraith");
    this.Story.KillQuest(5038, "portalmaze", "Jurassic Monkey");
    this.Story.KillQuest(5039, "portalmaze", "Lazor Dino");
    this.Story.KillQuest(5040, "portalmaze", "Time Wraith");
    this.Story.MapItemQuest(5041, "portalmaze", [4408, 4409, 4410]);
    this.Story.KillQuest(5042, "portalmaze", "Time Wraith");
    this.Story.KillQuest(5043, "portalmaze", "Bucket Zombie");
    if (!this.Story.QuestProgression(5044)) {
      Core.EnsureAccept(5044);
      Core.HuntMonster("portalmaze", "Bucket Zombie", "Rain Bucket", 1);
      Core.HuntMonster("portalmaze", "Dancing Zombie", "Coral\u0027s Sunglasses", 1);
      Core.HuntMonster("portalmaze", "Tunneling Zombie", "Grick\u0027s Pickaxe", 1);
      Core.EnsureComplete(5044);
    }
    this.Story.KillQuest(5045, "portalmaze", "Time Wraith");
    this.Story.KillQuest(5046, "portalmaze", "Pactagonal Knight");
    this.Story.KillQuest(5047, "portalmaze", "Time Wraith");
    this.Story.KillQuest(5048, "portalmaze", "ChronoLord");
    this.Story.KillQuest(5049, "portalmaze", "Vorefax ");
    this.Story.KillQuest(5050, "portalmaze", "Mors Temporis");
  }
  DeepSpace() {
    if ((!Core.IsMember || Core.isCompletedBefore(5083))) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Xeven - The Time Assassin: Paradox Portal");
    }
    this.Story.PreLoad(this);
    this.ParadoxPortal();
    this.Story.MapItemQuest(5068, "tachyon", 4446);
    this.Story.KillQuest(5068, "tachyon", ["Time Wraith", "Timestream Rider"]);
    this.Story.KillQuest(5069, "tachyon", "Spacetime Anomaly");
    this.Story.MapItemQuest(5072, "tachyon", 4447, 4);
    this.Story.KillQuest(5072, "tachyon", ["Sandshark", "Bupers Camel"]);
    this.Story.MapItemQuest(5073, "tachyon", 4448);
    this.Story.MapItemQuest(5074, "tachyon", 4449);
    this.Story.KillQuest(5074, "tachyon", ["Time Wraith", "Timestream Rider"]);
    this.Story.KillQuest(5075, "tachyon", "Medusoid");
    this.Story.MapItemQuest(5076, "tachyon", 4450, 3);
    this.Story.MapItemQuest(5076, "tachyon", 4451, 3);
    this.Story.KillQuest(5076, "tachyon", ["Jungle Tog", "Jungle Fury"]);
    this.Story.MapItemQuest(5077, "tachyon", 4452);
    this.Story.MapItemQuest(5078, "tachyon", 4453);
    this.Story.KillQuest(5078, "tachyon", ["Time Wraith", "Timestream Rider"]);
    this.Story.KillQuest(5079, "tachyon", "Void Serpent");
    this.Story.MapItemQuest(5080, "tachyon", 4454, 5);
    this.Story.KillQuest(5080, "tachyon", ["Ice Wolf", "Polar Elemental"]);
    this.Story.MapItemQuest(5081, "tachyon", 4455);
    this.Story.MapItemQuest(5082, "tachyon", 4456);
    this.Story.KillQuest(5083, "tachyon", "Svelgr the Devourer");
  }
  BaconCatFortress() {
    if (Core.isCompletedBefore(5108)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Ziri - The Daimon: BaconCat Fortress");
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5087, "baconcat", 4466, 7);
    this.Story.KillQuest(5088, "baconcat", "Yulgar Regular");
    this.Story.MapItemQuest(5089, "baconcat", 4467, 1);
    this.Story.KillQuest(5089, "baconcat", "Yulgar Regular");
    this.Story.KillQuest(5090, "baconcat", "Slime");
    this.Story.MapItemQuest(5091, "baconcat", 4473, 1);
    this.Story.KillQuest(5092, "baconcat", ["Baconcatzard", "Pizzacatzard"]);
    if (!this.Story.QuestProgression(5093)) {
      Core.EnsureAccept(5093);
      Core.HuntMonsterMapID("baconcat", 26, "Scary Face Paint!", 10);
      Core.HuntMonsterMapID("baconcat", 26, "Honking Clown Nose", 3);
      Core.HuntMonsterMapID("baconcat", 26, "Rainbow Wig", 3);
      Core.EnsureComplete(5093);
    }
    this.Story.MapItemQuest(5094, "baconcat", 4468, 9);
    this.Story.KillQuest(5095, "baconcat", ["Fart Elemental", "Litter Elemental"]);
    this.Story.KillQuest(5096, "baconcat", ["King Strong", "Box", "King Strong"]);
    this.Story.MapItemQuest(5097, "baconcat", 4469, 4);
    if (!this.Story.QuestProgression(5098)) {
      Core.EnsureAccept(5098);
      Core.Join("baconcat", "r11a", "Left");
      Core.Logger("Cutscene may have appeared... \u0060Hunt\u0060 wil resume soon, please be patient.");
      Bot.Wait.ForCellChange("Cut1");
      Core.Sleep(2500);
      Core.HuntMonsterMapID("baconcat", 41, "Oopy Defeated");
      Core.HuntMonsterMapID("baconcat", 40, "Bloopy Defeated");
      Core.HuntMonsterMapID("baconcat", 42, "Hoopy Defeated");
      Core.HuntMonsterMapID("baconcat", 43, "Frood Defeated");
      Core.EnsureComplete(5098);
    }
    if (!this.Story.QuestProgression(5099)) {
      Core.EnsureAccept(5099);
      Core.KillMonster("baconcat", "r12", "Left", "Red Shell Turtle", "Turtle Shells", 5);
      Core.KillMonster("baconcat", "r12", "Left", "Snapper Shrub", "Power Flower", 3);
      Core.EnsureComplete(5099);
    }
    this.Story.KillQuest(5100, "baconcat", "Horcio");
    this.Story.KillQuest(5109, "baconcat", "Corn Minion");
    this.Story.KillQuest(5110, "baconcat", "Non-GMO Brutalcorn");
    this.Story.MapItemQuest(5101, "baconcat", 4470, 1);
    this.Story.KillQuest(5102, "baconcat", "Scent Trail");
    this.Story.KillQuest(5103, "baconcat", ["Buttermancer", "Potato Knight"]);
    this.Story.KillQuest(5104, "baconcat", "King of the Unbread");
    this.Story.KillQuest(5105, "baconcat", "Chainsaw Actor");
    this.Story.KillQuest(5106, "baconcat", "Paladin Actor");
    this.Story.KillQuest(5107, "baconcat", "Kitty Boo Boo");
    if (!this.Story.QuestProgression(5108)) {
      Core.EnsureAccept(5108);
      Core.KillMonster("baconcatyou", "Enter", "Spawn", "*", "Defeated YOURSELF!");
      Core.EnsureComplete(5108);
    }
  }
  LaserSharkInvasion() {
    if (Core.isCompletedBefore(5120)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Ziri - The Daimon: Laser Shark Invasion");
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(5111, "baconcatlair", "Cloud Shark");
    this.Story.KillQuest(5112, "baconcatlair", "Ice Cream Shark");
    if (!this.Story.QuestProgression(5113)) {
      Core.EnsureAccept(5113);
      Core.GetMapItem(4474, 6, "baconcatlair");
      Core.HuntMonster("baconcatlair", "Ice Cream Shark", "Big Cherry", 4);
      Core.EnsureComplete(5113);
    }
    if (!this.Story.QuestProgression(5114)) {
      Core.EnsureAccept(5114);
      Core.BuyItem("librarium", 651, "Really Big Pencil");
      Core.EnsureComplete(5114);
    }
    if (!this.Story.QuestProgression(5115)) {
      Core.EnsureAccept(5115);
      Core.GetMapItem(4475, 4, "baconcatlair");
      Core.HuntMonster("baconcatlair", "Sketchy Shark", "Shark Erased", 6);
      Core.EnsureComplete(5115);
    }
    if (!this.Story.QuestProgression(5116)) {
      Core.EnsureAccept(5116);
      Core.KillMonster("baconcat", "r12", "Left", "*", "Cheat Codes", 4);
      Core.EnsureComplete(5116);
    }
    if (!this.Story.QuestProgression(5117)) {
      Core.EnsureAccept(5117);
      Core.GetMapItem(4476, 4, "baconcatlair");
      Core.HuntMonster("baconcatlair", "8-Bit Shark", "Snot Kicked", 6);
      Core.EnsureComplete(5117);
    }
    if (!this.Story.QuestProgression(5118)) {
      Core.EnsureAccept(5118);
      Core.HuntMonster("baconcatlair", "Cat Clothed Shark", "Kittarian Clothes", 6);
      Core.HuntMonsterMapID("baconcatlair", 14, "Kittarian Spoon", 4);
      Core.HuntMonsterMapID("baconcatlair", 13, "Kittarian Fork", 4);
      Core.EnsureComplete(5118);
    }
    if (!this.Story.QuestProgression(5119)) {
      Core.EnsureAccept(5119);
      Core.HuntMonster("baconcatlair", "Cloud Shark", "Cloud Shark Farts", 3);
      Core.HuntMonster("baconcatlair", "Ice Cream Shark", "Shark Sprinkles", 3);
      Core.HuntMonster("baconcatlair", "Sketchy Shark", "College-Ruled Paper", 3);
      Core.HuntMonster("baconcatlair", "8-Bit Shark", "Great White DLC", 3);
      Core.HuntMonster("baconcatlair", "Cat Clothed Shark", "Kittarian Costumes", 3);
      Core.EnsureComplete(5119);
    }
    this.Story.KillQuest(5120, "baconcatlair", "Cloud Shark");
    if (Core.IsMember) {
      this.Story.KillQuest(5121, "baconcatlair", "Robo Shark");
      this.Story.MapItemQuest(5122, "baconcatlair", 4477, 4);
      if (!this.Story.QuestProgression(5123)) {
        Core.EnsureAccept(5123);
        Core.HuntMonster("baconcatlair", "Robo Shark", "Walking Shark 2 Destroyed", 4);
        Core.HuntMonster("baconcatlair", "Robo Shark", "Walking Shark 1 Destroyed", 4);
        Core.EnsureComplete(5123);
      }
      this.Story.KillQuest(5124, "baconcatlair", "Robo Shark");
      if (!this.Story.QuestProgression(5125)) {
        Core.EnsureAccept(5125);
        Core.HuntMonster("baconcatlair", "Shark Invader", "Hi Score", 100);
        Core.HuntMonster("baconcatlair", "Shark Invader", "BONUS!");
        Core.EnsureComplete(5125);
      }
      this.Story.MapItemQuest(5126, "baconcatlair", 4480, 6);
      this.Story.KillQuest(5126, "baconcatlair", "Robo Shark");
      this.Story.MapItemQuest(5127, "baconcatlair", 4479, 3);
      this.Story.KillQuest(5127, "baconcatlair", ["Party Shark", "Party Shark"]);
      this.Story.KillQuest(5128, "baconcatlair", "Laser Remora");
      this.Story.MapItemQuest(5129, "baconcatlair", 4478);
      this.Story.KillQuest(5130, "baconcatlair", "Cyborg Laser Shark");
      if (!this.Story.QuestProgression(5131)) {
        Core.EnsureAccept(5131);
        Core.HuntMonster("baconcatlair", "Robo Shark", "Wheel of Bacon Token", 5, false);
        Core.EnsureComplete(5131);
      }
    }
  }
  DeathPit() {
    if (Core.isCompletedBefore(5154)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Pax - The Warlord: Death Pit");
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5133, "DeathPit", [4484, 4485, 4486, 4487, 4488, 4489, 4490, 4491]);
    this.Story.KillQuest(5134, "DeathPit", "Training Dummy");
    this.Story.KillQuest(5135, "DeathPit", "Omar the Meek");
    this.Story.KillQuest(5136, "DeathPit", "Sneevil");
    this.Story.KillQuest(5137, "DeathPit", "Hattori");
    if (!this.Story.QuestProgression(5138)) {
      Core.EnsureAccept(5138);
      Core.HuntMonster("deathpit", "Giant Green Slime", "Giant Slime Defeated", 1);
      Core.HuntMonster("deathpit", "Slime", "Slime Defeated", 4);
      Core.EnsureComplete(5138);
    }
    this.Story.KillQuest(5139, "DeathPit", "Sludgelord");
    this.Story.KillQuest(5140, "DeathPit", "Salamander");
    this.Story.KillQuest(5141, "DeathPit", "Trobble");
    this.Story.KillQuest(5142, "DeathPit", "Trobble");
    this.Story.KillQuest(5143, "DeathPit", "Horc Gladiator");
    this.Story.KillQuest(5144, "DeathPit", "Drakel Brawler");
    this.Story.KillQuest(5145, "DeathPit", "Drakel Gladiator");
    this.Story.KillQuest(5146, "DeathPit", "Drakel Battlemaster");
    this.Story.KillQuest(5147, "DeathPit", "General Gall");
    this.Story.KillQuest(5148, "DeathPit", "Drakel Brawler");
    this.Story.KillQuest(5149, "DeathPit", "General Velm");
    this.Story.KillQuest(5150, "DeathPit", "Drakel Battlemaster");
    this.Story.KillQuest(5151, "DeathPit", "General Chud");
    this.Story.KillQuest(5152, "DeathPit", "Drakel Battlemaster");
    this.Story.KillQuest(5153, "DeathPit", "General Hun\u0027Gar");
    this.Story.KillQuest(5154, "DeathPit", "Warlord Pax");
  }
  DeathPitPVP() {
    if (Core.isCompletedBefore(5165)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Pax - The Warlord: Death Pit");
    }
    this.Story.PreLoad(this);
    this.DeathPit();
    if (!this.Story.QuestProgression(5155)) {
      Core.EnsureAccept(5155);
      this.Farm.DeathPitToken(1, true);
      Core.EnsureComplete(5155);
    }
    if (!this.Story.QuestProgression(5156)) {
      Core.EnsureAccept(5156);
      this.Farm.DeathPitToken(15, true);
      Core.EnsureComplete(5156);
    }
    if (!this.Story.QuestProgression(5157)) {
      Core.EnsureAccept(5157);
      this.Farm.DeathPitToken("Brawler Token", 3, true, true);
      this.Farm.DeathPitToken("Restorer Token", 4, true, true);
      Core.EnsureComplete(5157);
    }
    if (!this.Story.QuestProgression(5165)) {
      Core.EnsureAccept(5165);
      this.Farm.DeathPitToken("Death Pit Victory (Captain Defeat)", 1, true, true);
      Core.EnsureComplete(5165);
    }
  }
  ShiftingPyramid() {
    if (Core.isCompletedBefore(5187)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Sekt - The Eternal: Shifting Pyramid");
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5166)) {
      Core.EnsureAccept(5166);
      Core.KillMonster("whitehole", "r2", "Left", "Vortex Mage", "Infinity Text Page", 8);
      Core.EnsureComplete(5166);
    }
    if (!this.Story.QuestProgression(5167)) {
      Core.EnsureAccept(5167);
      Core.HuntMonster("whitehole", "Vortex Naga", "Naga Slain", 3);
      Core.HuntMonster("whitehole", "Vortex Hawk", "Hawk Slain", 3);
      Core.EnsureComplete(5167);
    }
    if (!this.Story.QuestProgression(5168)) {
      Core.EnsureAccept(5168);
      Core.HuntMonster("whitehole", "Gate Goblin", "Balm Cartouche");
      Core.EnsureComplete(5168);
    }
    if (!this.Story.QuestProgression(5169)) {
      Core.EnsureAccept(5169);
      Core.HuntMonster("whitehole", "Vortex Walker", "Scale Cartouche Fragment", 5);
      Core.EnsureComplete(5169);
    }
    if (!this.Story.QuestProgression(5170)) {
      Core.EnsureAccept(5170);
      Core.HuntMonster("whitehole", "Dimensional Crystal", "Quartz", 3);
      Core.HuntMonster("whitehole", "Gate Goblin", "Lime", 2);
      Core.HuntMonster("whitehole", "Vortex Matter", "Natron");
      Core.EnsureComplete(5170);
    }
    this.Story.MapItemQuest(5171, "whitehole", 4539);
    if (!this.Story.QuestProgression(5172)) {
      Core.EnsureAccept(5172);
      Core.KillMonster("whitehole", "r3", "Left", "Dimensional Crystal", "Quartz", 4);
      Core.KillMonster("whitehole", "r6", "Left", "Gate Goblin", "Lime", 1);
      Core.KillMonster("whitehole", "r10", "Left", "Vortex Matter", "Ash", 3);
      Core.EnsureComplete(5172);
    }
    this.Story.MapItemQuest(5173, "whitehole", 4540, 4);
    this.Story.MapItemQuest(5173, "whitehole", 4542);
    if (!this.Story.QuestProgression(5174)) {
      Core.EnsureAccept(5174);
      Core.HuntMonster("whitehole", "Vortex Hawk", "Feather of Ma\u0027at");
      Core.EnsureComplete(5174);
    }
    if (!this.Story.QuestProgression(5175)) {
      Core.EnsureAccept(5175);
      Core.HuntMonster("whitehole", "Hand of Ma\u0027at", "Judgement Passed");
      Core.EnsureComplete(5175);
    }
    if (!this.Story.QuestProgression(5176)) {
      Core.EnsureAccept(5176);
      Core.HuntMonster("whitehole", "Vortex Mage", "Scroll Cartouche");
      Core.EnsureComplete(5176);
    }
    this.Story.MapItemQuest(5177, "whitehole", 4541, 4);
    if (!this.Story.QuestProgression(5178)) {
      Core.EnsureAccept(5178);
      Core.HuntMonster("whitehole", "Vortex Naga", "Cartouche Fragment", 6);
      Core.EnsureComplete(5178);
    }
    this.Story.MapItemQuest(5179, "whitehole", 4543);
    if (!this.Story.QuestProgression(5180)) {
      Core.EnsureAccept(5180);
      Core.HuntMonster("whitehole", "Vortex Crystal", "Natron", 5);
      Core.EnsureComplete(5180);
    }
    if (!this.Story.QuestProgression(5181)) {
      Core.EnsureAccept(5181);
      Core.HuntMonster("whitehole", "Vortex Guardian", "Guardian Slain");
      Core.EnsureComplete(5181);
    }
    if (!this.Story.QuestProgression(5182)) {
      Core.EnsureAccept(5182);
      Core.HuntMonster("whitehole", "Dimensional Crystal", "Quartz", 2);
      Core.HuntMonster("whitehole", "Gate Goblin", "Lime", 4);
      Core.HuntMonster("whitehole", "Vortex Matter", "Ash", 1);
      Core.EnsureComplete(5182);
    }
    this.Story.MapItemQuest(5183, "whitehole", 4544);
    if (!this.Story.QuestProgression(5184)) {
      Core.EnsureAccept(5184);
      Core.HuntMonster("whitehole", "Dimensional Crystal", "Sun Cartouche");
      Core.HuntMonster("whitehole", "Dimensional Crystal", "Sky Cartouche");
      Core.HuntMonster("whitehole", "Vortex Matter", "Star Cartouche");
      Core.HuntMonster("whitehole", "Vortex Crystal", "Moon Cartouche");
      Core.EnsureComplete(5184);
    }
    this.Story.MapItemQuest(5185, "whitehole", 4545, 4);
    if (!this.Story.QuestProgression(5186)) {
      Core.EnsureAccept(5186);
      Core.HuntMonster("whitehole", "Mehensi Serpent", "Mehen Slain");
      Core.EnsureComplete(5186);
    }
    this.Story.MapItemQuest(5187, "whitehole", 4546);
  }
  FourthDimensionalPyramid() {
    if (Core.isCompletedBefore(5212)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Sekt - The Eternal: Fourth Dimensional Pyramid");
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(5189, "fourdpyramid", "Sekt");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(5190, "fourdpyramid", "Negastri Hound");
    this.Story.MapItemQuest(5191, "fourdpyramid", 4556, 1);
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(5192)) {
      Core.EnsureAccept(5192);
      Core.GetMapItem(4557, 1, "fourdpyramid");
      Core.HuntMonster("fourdpyramid", "Sekt\u0027s Mummy", "Mummy Grease", 1);
      Core.EnsureComplete(5192);
    }
    this.Story.MapItemQuest(5193, "fourdpyramid", 4558, 1);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(5194, "fourdpyramid", "Nega Mummy");
    this.Story.MapItemQuest(5195, "fourdpyramid", 4559, 1);
    if (!this.Story.QuestProgression(5196)) {
      Core.EnsureAccept(5196);
      Core.GetMapItem(4560, 1, "fourdpyramid");
      Core.HuntMonster("fourdpyramid", "Nega Mummy", "Canopic Jar", 1);
      Core.HuntMonster("fourdpyramid", "Guardian of Anubyx", "Tesseract Energy", 5);
      Core.EnsureComplete(5196);
    }
    this.Story.MapItemQuest(5197, "fourdpyramid", 4561, 1);
    if (!this.Story.QuestProgression(5198)) {
      Core.EnsureAccept(5198);
      Core.HuntMonsterMapID("fourdpyramid", 19, "White Gem", 2);
      Core.HuntMonsterMapID("fourdpyramid", 20, "Black Gem", 2);
      Core.EnsureComplete(5198);
    }
    this.Story.MapItemQuest(5199, "fourdpyramid", 4562, 4);
    this.Story.MapItemQuest(5199, "fourdpyramid", 4564, 1);
    this.Story.KillQuest(5200, "fourdpyramid", "Nega Mummy");
    this.Story.KillQuest(5201, "fourdpyramid", "Guardian of Anubyx");
    this.Story.MapItemQuest(5202, "fourdpyramid", 4565, 1);
    this.Story.MapItemQuest(5203, "fourdpyramid", 4566, 1);
    this.Story.MapItemQuest(5204, "fourdpyramid", 4567, 1);
    if (!this.Story.QuestProgression(5205)) {
      Core.EnsureAccept(5205);
      Core.GetMapItem(4568, 1, "fourdpyramid");
      Core.HuntMonster("fourdpyramid", "Tesseract Sprite", "Tesseract Sprites", 8);
      Core.EnsureComplete(5205);
    }
    this.Story.MapItemQuest(5206, "fourdpyramid", 4569, 1);
    if (!this.Story.QuestProgression(5207)) {
      Core.EnsureAccept(5207);
      Core.GetMapItem(4570, 1, "fourdpyramid");
      Core.HuntMonster("fourdpyramid", "Tesseract Goblin", "Goblin Tools", 4);
      Core.EnsureComplete(5207);
    }
    if (!this.Story.QuestProgression(5208)) {
      Core.EnsureAccept(5208);
      Core.HuntMonsterMapID("fourdpyramid", 19, "White Gem", 1);
      Core.HuntMonsterMapID("fourdpyramid", 20, "Black Gem", 3);
      Core.EnsureComplete(5208);
    }
    this.Story.MapItemQuest(5209, "fourdpyramid", 4571, 4);
    this.Story.MapItemQuest(5209, "fourdpyramid", 4572, 1);
    this.Story.MapItemQuest(5210, "fourdpyramid", 4573, 1);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(5211, "fourdpyramid", "Black Plague");
    this.Story.MapItemQuest(5212, "fourdpyramid", 4574, 1);
  }
  Yasaris() {
    if (Core.isCompletedBefore(5239)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5213, "yasaris", 4590);
    this.Story.MapItemQuest(5214, "yasaris", 4576);
    this.Story.KillQuest(5215, "yasaris", "Vortex Hawk");
    this.Story.KillQuest(5216, "yasaris", "Sacred Serpent");
    this.Story.MapItemQuest(5217, "yasaris", 4577);
    this.Story.MapItemQuest(5218, "yasaris", 4578);
    if ((!Bot.Quests.IsUnlocked(5220) || !Core.CheckInventory("Preserved Venom Sac of Mehensi"))) {
      Core.AddDrop("Preserved Venom", "Preserved Venom Sac of Mehensi");
      Core.EnsureAccept(5219);
      Core.GetMapItem(4579, 1, "yasaris");
      Bot.Wait.ForPickup("Preserved Venom");
      Core.EnsureComplete(5219);
      Bot.Wait.ForPickup("Preserved Venom Sac of Mehensi");
    }
    this.Story.ChainQuest(5240);
    this.Story.MapItemQuest(5220, "yasaris", 4591);
    if (!this.Story.QuestProgression(5221)) {
      Core.EnsureAccept(5221);
      Core.HuntMonster("yasaris", "Avatar of Anubyx", "Baboon, Jackal", 1);
      Core.HuntMonster("yasaris", "Inverted Avatar", "Falcon, Human", 1);
      Core.EnsureComplete(5221);
    }
    this.Story.MapItemQuest(5222, "yasaris", 4580);
    this.Story.MapItemQuest(5223, "yasaris", 4581);
    if (!this.Story.QuestProgression(5224)) {
      Core.EnsureAccept(5224);
      Core.HuntMonster("yasaris", "Avatar of Anubyx", "Energy Vessel", 1);
      Core.HuntMonster("yasaris", "Negastri Hound", "Tesseract Energy", 5);
      Core.EnsureComplete(5224);
    }
    this.Story.MapItemQuest(5225, "yasaris", 4582);
    if (!Core.CheckInventory("Charged Spear of Anubyx")) {
      Core.AddDrop("Get Charged Spear of Anubyx", "Charged Spear of Anubyx");
      Core.EnsureAccept(5226);
      Core.GetMapItem(4583, 1, "yasaris");
      Core.EnsureComplete(5226);
      Bot.Wait.ForPickup("Get Charged Spear of Anubyx");
      Bot.Wait.ForPickup("Charged Spear of Anubyx");
    }
    this.Story.ChainQuest(5241);
    this.Story.MapItemQuest(5227, "yasaris", 4592);
    this.Story.KillQuest(5228, "yasaris", "Dimensional Crystal");
    this.Story.MapItemQuest(5229, "yasaris", 4584);
    if (!this.Story.QuestProgression(5230)) {
      Core.EnsureAccept(5230);
      Core.GetMapItem(4585, 1, "yasaris");
      Core.HuntMonster("yasaris", "Tesseract Sprite", "Tesseract Energy", 8);
      Core.EnsureComplete(5230);
    }
    this.Story.MapItemQuest(5231, "yasaris", 4593);
    this.Story.KillQuest(5232, "yasaris", "Dimensional Crystal");
    if ((!Bot.Quests.IsUnlocked(5234) || !Core.CheckInventory("Crystal of Hatoth"))) {
      Core.AddDrop("Crystal of Hatoth");
      Core.EnsureAccept(5233);
      Core.GetMapItem(4595, 1, "yasaris");
      Core.GetMapItem(4586, 1, "yasaris");
      Core.EnsureComplete(5233);
      Bot.Wait.ForPickup("Crystal of Hatoth");
    }
    this.Story.ChainQuest(5242);
    this.Story.MapItemQuest(5234, "yasaris", 4594);
    if (!this.Story.QuestProgression(5235)) {
      Core.EnsureAccept(5235);
      Core.GetMapItem(4587, 4, "yasaris");
      Core.HuntMonster("yasaris", "Avatar of Serepthys", "Gem of Serepthys", 4);
      Core.EnsureComplete(5235);
    }
    this.Story.MapItemQuest(5236, "yasaris", 4588, 4);
    this.Story.KillQuest(5237, "yasaris", "Spirit of Ptahmun");
    this.Story.MapItemQuest(5238, "yasaris", 4589);
    if ((!Bot.Quests.IsUnlocked(5239) || !Core.CheckInventory("Heart of Ptahmun"))) {
      Core.AddDrop("Heart of Ptahmun");
      Core.EnsureAccept(5238);
      Core.GetMapItem(4589, 1, "yasaris");
      Core.EnsureComplete(5238);
      Bot.Wait.ForPickup("Heart of Ptahmun");
    }
    this.Story.ChainQuest(5243);
    this.Story.KillQuest(5239, "yasaris", "Serepthys");
  }
  ShatterGlassMaze() {
    if (Core.isCompletedBefore(5313)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("Scarletta - The Sorceress: ShatterGlass Maze");
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5298)) {
      Core.EnsureAccept(5298);
      Core.GetMapItem(4678, 1, "hedgemaze");
      Core.HuntMonster("hedgemaze", "Knight\u0027s Reflection", "Knight\u0027s Reflection Dispersed", 1);
      Core.EnsureComplete(5298);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(5299)) {
      Core.EnsureAccept(5299);
      Core.HuntMonster("hedgemaze", "Mirrored Shard", "Mirror Shard Slain", 4);
      Core.HuntMonsterMapID("hedgemaze", 48, "Hedge Goblin Slain", 4);
      Core.HuntMonsterMapID("hedgemaze", 20, "Minotaur Slain", 3);
      this.Story.MapItemQuest(5299, "hedgemaze", 4679);
    }
    this.Story.KillQuest(5300, "hedgemaze", "Knight\u0027s Reflection");
    this.Story.MapItemQuest(5301, "hedgemaze", 4680);
    this.Story.KillQuest(5302, "hedgemaze", "Hedge Goblin");
    this.Story.MapItemQuest(5303, "hedgemaze", 4681, 12);
    this.Story.KillQuest(5304, "hedgemaze", "Mirrored Shard");
    this.Story.MapItemQuest(5305, "hedgemaze", 4682);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(5306, "hedgemaze", "Minotaur Prime");
    this.Story.MapItemQuest(5307, "hedgemaze", 4683);
    this.Story.MapItemQuest(5308, "hedgemaze", 4684);
    this.Story.MapItemQuest(5309, "hedgemaze", 4685, 5);
    if (!this.Story.QuestProgression(5310)) {
      Core.EnsureAccept(5310);
      Core.KillMonster("hedgemaze", "r21", "Right", "*", "Maze Monster Killed", 8);
      Core.EnsureComplete(5310);
    }
    this.Story.MapItemQuest(5311, "hedgemaze", 4686);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(5312, "hedgemaze", "Shattered Knight");
    this.Story.KillQuest(5313, "hedgemaze", "Resurrected Minotaur");
  }
  TowerofMirrors() {
    if (Core.isCompletedBefore(5332)) {
      return;
    }
    Core.Logger(`${Core.SoloClass}, ${Core.FarmClass}`);
    this.ShatterGlassMaze();
    if (this.doAll) {
      Core.Logger("Scarletta - The Sorceress: Tower of Mirrors");
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5314)) {
      Core.EnsureAccept(5314);
      Core.HuntMonster("towerofmirrors", "Glassgoyle", "Glass Powder", 8);
      Core.HuntMonster("towerofmirrors", "Glass Serpent", "Reflective Venom", 4);
      Core.EnsureComplete(5314);
    }
    if (!this.Story.QuestProgression(5315)) {
      Core.EnsureAccept(5315);
      Core.GetMapItems([[4691, 1], [4692, 1]], "towerofmirrors");
      Core.HuntMonster("towerofmirrors", "Silver Elemental", "Mirror Key", 1);
      Core.EnsureComplete(5315);
    }
    if (!this.Story.QuestProgression(5316)) {
      Core.EnsureAccept(5316);
      Core.HuntMonster("towerofmirrors", "Phans", "Mosh Past the Phans", 8);
      Core.HuntMonster("towerofmirrors", "Phans", "Backstage Pass", 1);
      Core.EnsureComplete(5316);
    }
    if (!this.Story.QuestProgression(5317)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(5317);
      Core.HuntMonsterMapID("towerofmirrors", 36, "Lathannos the Reversed Defeated");
      Core.EnsureComplete(5317);
    }
    if (!this.Story.QuestProgression(5318)) {
      Core.EnsureAccept(5318);
      Core.GetMapItems([[4687, 1], [4693, 1]], "towerofmirrors");
      Core.HuntMonster("towerofmirrors", "Silver Elemental", "Andres\u0027 Mirror Key", 1);
      Core.EnsureComplete(5318);
    }
    if (!this.Story.QuestProgression(5319)) {
      Core.EnsureAccept(5319);
      Core.HuntMonster("towerofmirrors", "Runway Wraith", "Runway Wraith Defeated", 6);
      Core.HuntMonster("towerofmirrors", "Runway Wraith", "Avant-Garde Footwear", 1);
      Core.HuntMonster("towerofmirrors", "Runway Wraith", "Retro Wig", 1);
      Core.HuntMonster("towerofmirrors", "Runway Wraith", "Someone\u0027s Wearable Art Project", 1);
      Core.EnsureComplete(5319);
    }
    if (!this.Story.QuestProgression(5320)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(5320);
      Core.HuntMonsterMapID("towerofmirrors", 40, "Lukrisio the Buffed Defeated");
      Core.EnsureComplete(5320);
    }
    if (!this.Story.QuestProgression(5321)) {
      Core.EnsureAccept(5321);
      Core.GetMapItems([[4688, 1], [4694, 1]], "towerofmirrors");
      Core.HuntMonster("towerofmirrors", "Silver Elemental", "Gisele\u0027s Mirror Key", 1);
      Core.EnsureComplete(5321);
    }
    if (!this.Story.QuestProgression(5322)) {
      Core.EnsureAccept(5322);
      Core.HuntMonster("towerofmirrors", "Pageant Mom", "Pageant Mom Defeated", 8);
      Core.HuntMonster("towerofmirrors", "Pageant Mom", "Pageant Sash", 1);
      Core.EnsureComplete(5322);
    }
    if (!this.Story.QuestProgression(5323)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(5323);
      Core.HuntMonsterMapID("towerofmirrors", 45, "Mendeskar the Smudged Defeated");
      Core.EnsureComplete(5323);
    }
    if (!this.Story.QuestProgression(5324)) {
      Core.EnsureAccept(5324);
      Core.GetMapItems([[4689, 1], [4695, 1]], "towerofmirrors");
      Core.HuntMonster("towerofmirrors", "Silver Elemental", "Emilia\u0027s Mirror Key", 1);
      Core.EnsureComplete(5324);
    }
    if (!this.Story.QuestProgression(5325)) {
      Core.EnsureAccept(5325);
      Core.HuntMonster("towerofmirrors", "Stage Tech", "Stage Tech Defeated", 9);
      Core.HuntMonster("towerofmirrors", "Stage Tech", "Rope Ladder");
      Core.EnsureComplete(5325);
    }
    if (!this.Story.QuestProgression(5326)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(5326);
      Core.HuntMonsterMapID("towerofmirrors", 49, "Atticus the Warped Defeated");
      Core.EnsureComplete(5326);
    }
    if (!this.Story.QuestProgression(5327)) {
      Core.EnsureAccept(5327);
      Core.GetMapItems([[4690, 1], [4696, 1]], "towerofmirrors");
      Core.HuntMonster("towerofmirrors", "Silver Elemental", "Dora\u0027s Mirror Key", 1);
      Core.EnsureComplete(5327);
    }
    if (!this.Story.QuestProgression(5328)) {
      Core.EnsureAccept(5328);
      Core.HuntMonster("towerofmirrors", "Sasquatch", "Sasquatches Defeated", 10);
      Core.HuntMonster("towerofmirrors", "Sasquatch", "Tracking Tag", 5);
      Core.EnsureComplete(5328);
    }
    if (!this.Story.QuestProgression(5329)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(5329);
      Core.HuntMonsterMapID("towerofmirrors", 52, "Leofire the Shattered Defeated");
      Core.EnsureComplete(5329);
    }
    this.Story.KillQuest(5330, "towerofmirrors", "Fervent Suitor");
    this.Story.MapItemQuest(5331, "towerofmirrors", 4697);
    Bot.Wait.ForCellChange("Cut4");
    while ((!Bot.ShouldStop() && (Bot.Player.Cell() !== "Enter"))) {
      Core.Jump();
      Core.Sleep();
    }
    if (!this.Story.QuestProgression(5332)) {
      Core.AddDrop("Blood Sorceress");
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(5332);
      Core.HuntMonsterMapID("towerofmirrors", 32, "Defeat the Groglurk");
      Core.EnsureComplete(5332);
    }
  }
  AntiqueShop() {
    if (Core.isCompletedBefore(5434)) {
      return;
    }
    if (this.doAll) {
      Core.Logger("??? - The Stranger: Antique Shop");
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5428, "cursedshop", 4803);
    this.Story.KillQuest(5429, "cursedshop", "Antique Chair");
    this.Story.KillQuest(5430, "cursedshop", "UnDresser");
    this.Story.KillQuest(5431, "cursedshop", "Writing Desk");
    this.Story.KillQuest(5432, "cursedshop", "Grandfather Clock");
    this.Story.MapItemQuest(5433, "cursedshop", [4804, 4805]);
    if (!this.Story.QuestProgression(5434)) {
      Core.EnsureAccept(5434);
      Core.GetMapItem(4806, 1, "cursedshop");
      Core.HuntMonster("cursedshop", "Arcane Sentinel", "Darkwood\u0027s Robe", 1);
      Core.EnsureComplete(5434);
    }
  }
  MysteriousDungeon() {
    if (Core.isCompletedBefore(5451)) {
      return;
    }
    this.AntiqueShop();
    if (this.doAll) {
      Core.Logger("??? - The Stranger: Mysterious Dungeon");
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5428, "cursedshop", 4803);
    this.Story.KillQuest(5429, "cursedshop", "Antique Chair");
    this.Story.KillQuest(5430, "cursedshop", "UnDresser");
    this.Story.KillQuest(5431, "cursedshop", "Writing Desk");
    this.Story.KillQuest(5432, "cursedshop", "Grandfather Clock");
    this.Story.MapItemQuest(5433, "cursedshop", [4804, 4805]);
    if (!this.Story.QuestProgression(5434)) {
      Core.EnsureAccept(5434);
      Core.GetMapItem(4806, 1, "cursedshop");
      Core.HuntMonster("cursedshop", "Arcane Sentinel", "Darkwood\u0027s Robe", 1);
      Core.EnsureComplete(5434);
    }
    this.Story.MapItemQuest(5438, "MysteriousDungeon", 4818);
    this.Story.KillQuest(5439, "MysteriousDungeon", "Skudly");
    this.Story.MapItemQuest(5440, "MysteriousDungeon", 4808);
    this.Story.MapItemQuest(5441, "MysteriousDungeon", 4809);
    this.Story.MapItemQuest(5442, "MysteriousDungeon", [4810, 4811, 4812, 4813, 4814, 4815, 4816]);
    this.Story.MapItemQuest(5443, "MysteriousDungeon", 4817);
    this.Story.KillQuest(5444, "MysteriousDungeon", "Skudly");
    this.Story.KillQuest(5445, "MysteriousDungeon", "Mysterious Stranger");
    this.Story.KillQuest(5446, "MysteriousDungeon", "Vaden", false);
    this.Story.KillQuest(5447, "MysteriousDungeon", "Xeight", false);
    this.Story.KillQuest(5448, "MysteriousDungeon", "Ziri", false);
    this.Story.KillQuest(5449, "MysteriousDungeon", "Pax", false);
    this.Story.KillQuest(5450, "MysteriousDungeon", "Sekt", false);
    this.Story.KillQuest(5451, "MysteriousDungeon", "Scarletta", false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreToD();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
