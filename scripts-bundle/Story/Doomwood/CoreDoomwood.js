// Transpiled by AQMS Roslyn AST Transpiler from Story/Doomwood/CoreDoomwood.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreDoomwood = globalThis.CoreDoomwood = class CoreDoomwood {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  CompleteDoomwood() {
    this.DoomwoodPart1();
    this.DoomwoodPart2();
    this.DoomwoodPart3();
    this.AQWZombies();
  }
  DoomwoodPart1() {
    this.DoomwoodForest();
    this.ChoppingMaul();
    this.NecroTower();
    this.NecroU();
    this.TempleOfTheLight();
    this.MadScientistsLab();
  }
  DoomwoodPart2() {
    this.NecropolisDungeon();
    this.NecropolisCavern();
  }
  DoomwoodPart3() {
    this.Thornsgarde();
    this.Stonewood();
    this.TechDungeon();
    this.StonewoodForest();
    this.TechFortress();
  }
  DoomwoodForest() {
    if (Core.isCompletedBefore(1089)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(1080);
    if (!this.Story.QuestProgression(1064)) {
      Core.EnsureAccept(1064);
      Core.HuntMonster("doomwood", "Doomwood Ectomancer", "Ball of Ectoplasm", 3);
      Core.HuntMonster("doomwood", "Doomwood Bonemuncher", "Bonespike Collar", 4);
      Core.KillMonster("doomwood", "r8", "Right", "Doomwood Soldier", "Distal Fingerbone", 4);
      Core.EnsureComplete(1064);
    }
    this.Story.MapItemQuest(1065, "doomwood", 423, 5);
    if (!this.Story.QuestProgression(1066)) {
      Core.EnsureAccept(1066);
      Core.KillMonster("doomwood", "r6", "Right", "*", "Warrior Reinforced");
      Core.EnsureComplete(1066);
    }
    this.Story.MapItemQuest(1067, "doomwood", 422);
    this.Story.KillQuest(1068, "doomwood", "Undead Paladin");
    if (!this.Story.QuestProgression(1069)) {
      Core.EnsureAccept(1069);
      Core.HuntMonster("doomwood", "Doomwood Bonemuncher", "Muncher Mandibles", 3);
      Core.HuntMonster("doomwood", "Doomwood Bonemuncher", "Stained Skulls", 3);
      Core.HuntMonster("doomwood", "Doomwood Ectomancer", "Ecto-Coated Cloth Scraps", 3);
      Core.HuntMonster("doomwood", "Doomwood Soldier", "Fractured Tibia", 3);
      Core.EnsureComplete(1069);
    }
    if (!this.Story.QuestProgression(1070)) {
      Core.EnsureAccept(1070);
      Core.GetMapItem(427, "doomundead");
      Core.KillMonster("doomundead", "r3", "Right", "*", "Light Knight Lifeforce", 5);
      Core.EnsureComplete(1070);
    }
    this.Story.ChainQuest(1089);
  }
  ChoppingMaul() {
    if (Core.isCompletedBefore(1085)) {
      return;
    }
    this.DoomwoodForest();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1081, "maul", 435);
    this.Story.MapItemQuest(1082, "maul", 434, 13);
    if (!this.Story.QuestProgression(1083)) {
      Core.EnsureAccept(1083);
      Core.HuntMonster("maul", "Personal Chopper", "Chopper Quarantined", 2);
      Core.HuntMonster("maul", "Slimeskull", "Slimeskull Quarantined", 6);
      Core.EnsureComplete(1083);
    }
    if (!this.Story.QuestProgression(1084)) {
      Core.EnsureAccept(1084);
      Core.KillMonster("maul", "r2", "Left", "*", "Body Part Donation", 10);
      Core.GetMapItem(436, 2, "maul");
      Core.EnsureComplete(1084);
    }
    this.Story.KillQuest(1085, "maul", "Creature Creation");
  }
  NecroTower() {
    if (Core.isCompletedBefore(1101)) {
      return;
    }
    this.ChoppingMaul();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1087)) {
      Core.EnsureAccept(1087);
      Core.KillMonster("necrotower", "r2", "Left", "Doomwood Treeant", "Pain-per", 5);
      Core.KillMonster("necrotower", "r2", "Left", "Slimeskull", "Toxic Goo", 5);
      Core.EnsureComplete(1087);
    }
    if (!this.Story.QuestProgression(1088)) {
      Core.EnsureAccept(1088);
      Core.HuntMonster("doomwood", "Doomwood Soldier", "Tombstone-Tuff (tm) Case", 1);
      Core.HuntMonster("doomwood", "Doomwood Soldier", "Nekron CruelPix Camera", 1);
      Core.EnsureComplete(1088);
    }
    if (!this.Story.QuestProgression(1090)) {
      Core.EnsureAccept(1090);
      Core.HuntMonsterMapID("necrotower", 4, "Seal Components");
      Core.EnsureComplete(1090);
    }
    this.Story.MapItemQuest(1091, "necrotower", 438);
    for (let i = 1092; (i <= 1101); i++) {
      this.Story.ChainQuest(i);
    }
  }
  NecroU() {
    if (Core.isCompletedBefore(1154)) {
      return;
    }
    this.NecroTower();
    this.Story.PreLoad(this);
    this.Story.KillQuest(1112, "necroU", "Ghoul");
    this.Story.MapItemQuest(1113, "necroU", 450, 5);
    if (!this.Story.QuestProgression(1114)) {
      Core.EnsureAccept(1114);
      Core.HuntMonster("necroU", "Ghoul", "Undead Wishes");
      Core.HuntMonster("necroU", "Doomwood Soldier", "Undead Dreams");
      Core.HuntMonster("necroU", "Doomwood Soldier", "Undead Ambitions");
      Core.EnsureComplete(1114);
    }
    this.Story.MapItemQuest(1115, "necroU", 449, 6);
    if (!this.Story.QuestProgression(1116)) {
      Core.EnsureAccept(1116);
      Core.HuntMonster("necrou", "Doomwood Soldier", "Back Bone", 3);
      Core.HuntMonster("necrou", "Doomwood Soldier", "Hip Bone", 3);
      Core.EnsureComplete(1116);
    }
    if (!this.Story.QuestProgression(1117)) {
      Core.EnsureAccept(1117);
      Core.GetMapItem(451, 3, "necroU");
      Core.HuntMonster("necrou", "Doomwood Treeant", "Splint-wood", 7);
      Core.EnsureComplete(1117);
    }
    if (!this.Story.QuestProgression(1118)) {
      Core.EnsureAccept(1118);
      Core.GetMapItem(452, 5, "necroU");
      Core.HuntMonster("necrou", "Slimeskull", "Sheet of Slime", 5);
      Core.EnsureComplete(1118);
    }
    this.Story.MapItemQuest(1119, "necroU", 453, 5);
    this.Story.KillQuest(1120, "necroU", "Doomwood Soldier");
    if (!this.Story.QuestProgression(1121)) {
      Core.EnsureAccept(1121);
      Core.GetMapItem(454, 3, "necroU");
      Core.GetMapItem(455, 3, "necroU");
      Core.HuntMonster("necrou", "Shelleton", "Shelleton Bale Culled", 3);
      Core.EnsureComplete(1121);
    }
    this.Story.ChainQuest(1154);
    this.Story.KillQuest(1170, "vordredboss", "Ultra Vordred");
  }
  TempleOfTheLight() {
    if (Core.isCompletedBefore(1148)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(1123)) {
      Core.EnsureAccept(1123);
      Core.KillMonster("temple", "r2", "Up", "SlimeSkull", "Slimeskull Trophy", 3);
      Core.KillMonster("temple", "r2", "Up", "Doomwood Bonemuncher", "Munched Boneshard", 3);
      Core.KillMonster("temple", "r2", "Up", "Shelleton", "Shelleton Shrapnel", 3);
      Core.EnsureComplete(1123);
    }
    if (!this.Story.QuestProgression(1124)) {
      Core.EnsureAccept(1124);
      Core.GetMapItem(456, 6, "temple");
      Core.KillMonster("temple", "r3", "Up", "Undead Mage", "Necrotic Rune", 3);
      Core.KillMonster("temple", "r3", "Up", "Doomwood Ectomancer", "Ecto-Covered Rune", 3);
      Core.EnsureComplete(1124);
    }
    if (!this.Story.QuestProgression(1125)) {
      Core.EnsureAccept(1125);
      Core.KillMonster("temple", "r4", "Up", "Ghoul", "Ghoulish Gear");
      Core.KillMonster("temple", "r4", "Up", "Lich", "Haunted Habiliment");
      Core.EnsureComplete(1125);
    }
    if (!this.Story.QuestProgression(1126)) {
      Core.EnsureAccept(1126);
      Core.GetMapItem(457, 8, "temple");
      Core.KillMonster("temple", "r5", "Up", "Skeletal Fire Mage", "Flame Extinguished", 6);
      Core.EnsureComplete(1126);
    }
    this.Story.KillQuest(1127, "temple", "Doomwood Ectomancer");
    if (!this.Story.QuestProgression(1128)) {
      Core.EnsureAccept(1128);
      Core.KillMonster("temple", "r2", "Up", "Doomwood Bonemuncher", "Masticated Mandible", 2);
      Core.KillMonster("temple", "r7", "Up", "Sanguine Souleater", "Freed Soul", 4);
      Core.EnsureComplete(1128);
    }
    this.Story.MapItemQuest(1129, "temple", 458, 12);
    if (!this.Story.QuestProgression(1130)) {
      Core.EnsureAccept(1130);
      Core.HuntMonster("temple", "Doomwood Ectomancer", "Ectoplasmic Orb", 1);
      Core.HuntMonster("temple", "Skeletal Fire Mage", "Conflagration Orb", 1);
      Core.EnsureComplete(1130);
    }
    if (!this.Story.QuestProgression(1131)) {
      Core.EnsureAccept(1131);
      Core.GetMapItem(459, 8, "temple");
      Core.HuntMonster("temple", "Ghoul", "Ghouls Gone", 6);
      Core.EnsureComplete(1131);
    }
    this.Story.KillQuest(1132, "temple", "Doomwood Ectomancer");
    if (!this.Story.QuestProgression(1133)) {
      Core.EnsureAccept(1133);
      Core.GetMapItem(460, 10, "temple");
      Core.HuntMonster("temple", "Sanguine Souleater", "Souls Soothed", 6);
      Core.EnsureComplete(1133);
    }
    if (!this.Story.QuestProgression(1134)) {
      Core.EnsureAccept(1134);
      Core.HuntMonster("temple", "Slimeskull", "Slime-Soaked Skull", 1);
      Core.HuntMonster("temple", "Doomwood Ectomancer", "Ecto-Covered Core", 1);
      Core.EnsureComplete(1134);
    }
    this.Story.MapItemQuest(1135, "temple", 461, 12);
    this.Story.KillQuest(1137, "temple", "Doomwood Soldier");
    this.Story.KillQuest(1138, "temple", "Ghoul");
    this.Story.MapItemQuest(1139, "temple", 462, 10);
    if (!this.Story.QuestProgression(1140)) {
      Core.EnsureAccept(1140);
      Core.HuntMonster("temple", "Doomwood Bonemuncher", "Spiky Collar", 1);
      Core.HuntMonster("temple", "Skeleton", "Vertebrae Trophy", 1);
      Core.EnsureComplete(1140);
    }
    if (!this.Story.QuestProgression(1141)) {
      Core.EnsureAccept(1141);
      Core.HuntMonster("temple", "Undead Mage", "Tattered Necronomicon", 4);
      Core.HuntMonster("temple", "Skeletal Fire Mage", "Scorched Necronomicon", 2);
      Core.EnsureComplete(1141);
    }
    if (!this.Story.QuestProgression(1142)) {
      Core.EnsureAccept(1142);
      Core.GetMapItem(463, 6, "temple");
      Core.HuntMonster("temple", "Shelleton", "Screaming Shell-skull", 2);
      Core.HuntMonster("temple", "Skeleton", "Grinning Jawbone", 3);
      Core.EnsureComplete(1142);
    }
    this.Story.KillQuest(1143, "temple", "Lich");
    this.Story.KillQuest(1144, "temple", "Dracolich");
    this.Story.MapItemQuest(1145, "temple", 464, 10);
    this.Story.KillQuest(1146, "temple", "Doomwood Bonemuncher");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(1147, "temple", "Cryptkeeper Lich");
    if (!this.Story.QuestProgression(1148)) {
      Core.EnsureAccept(1148);
      Core.KillMonster("temple", "r2", "Up", "Shelleton", "Basilisk\u0027s Scale");
      Core.KillMonster("temple", "r2", "Up", "Shelleton", "Scroll of Magic Inversion");
      Core.JumpWait();
      Core.Jump("Enter", "Spawn");
      Core.BuyItem("temple", 287, "Scroll of Cure Petrification");
      Core.EnsureComplete(1148);
    }
  }
  MadScientistsLab() {
    if (Core.isCompletedBefore(1169)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1155, "lab", 488);
    this.Story.KillQuest(1156, "lab", "Ant Giant");
    if (!this.Story.QuestProgression(1157)) {
      Core.EnsureAccept(1157);
      Core.GetMapItem(489, 3, "lab");
      Core.HuntMonster("lab", "Ant Giant", "Tuning Knob", 3);
      Core.EnsureComplete(1157);
    }
    this.Story.KillQuest(1158, "lab", "Ant Giant");
    this.Story.KillQuest(1159, "lab", "Ant Giant");
    this.Story.MapItemQuest(1160, "lab", 490, 6);
    if (!this.Story.QuestProgression(1161)) {
      Core.EnsureAccept(1161);
      Core.GetMapItem(491, 7, "lab");
      Core.HuntMonster("lab", "Giant Scorpion", "Spool of Blue Wire", 10);
      Core.EnsureComplete(1161);
    }
    this.Story.KillQuest(1162, "lab", "Ant Giant");
    this.Story.MapItemQuest(1163, "lab", 492, 10);
    this.Story.MapItemQuest(1164, "mountain", 493);
    this.Story.MapItemQuest(1169, "mountain", 494);
  }
  NecropolisDungeon() {
    if (Core.isCompletedBefore(2061)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(2044)) {
      Core.EnsureAccept(2044);
      Core.JumpWait();
      Core.KillMonster("necrodungeon", "r6", "Down", "*", "1 Floor Descended", 10);
      Core.EnsureComplete(2044);
    }
    if (!this.Story.QuestProgression(2045)) {
      Core.EnsureAccept(2045);
      Core.GetMapItem(1001, 1, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Necropolis Soldier", "Necropolis Soldier Slain", 7);
      Core.EnsureComplete(2045);
    }
    this.Story.MapItemQuest(2046, "necrodungeon", 1015, 5);
    this.Story.MapItemQuest(2046, "necrodungeon", 1002);
    if (!this.Story.QuestProgression(2047)) {
      Core.EnsureAccept(2047);
      Core.GetMapItem(1003, 1, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Slimeskull", "Slime Sentry Squished", 8);
      Core.EnsureComplete(2047);
    }
    if (!this.Story.QuestProgression(2048)) {
      Core.EnsureAccept(2048);
      Core.GetMapItem(1004, 1, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Necropolis Soldier", "Slimed Elevator Key", 1);
      Core.HuntMonster("necrodungeon", "Ghoul", "Ghoul Guardian Slain", 4);
      Core.EnsureComplete(2048);
    }
    if (!this.Story.QuestProgression(2049)) {
      Core.EnsureAccept(2049);
      Core.KillMonster("necrodungeon", "r11", "Down", "*", "1 Floor Descended", 10);
      Core.JumpWait();
      Core.EnsureComplete(2049);
    }
    if (!this.Story.QuestProgression(2050)) {
      Core.EnsureAccept(2050);
      Core.GetMapItem(1005, 1, "necrodungeon");
      Core.GetMapItem(1016, 3, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Slimeskull", "Suspicious Slime Bribed", 3);
      Core.HuntMonster("necrodungeon", "Necropolis Soldier", "Suspicious Soldier Bribed", 4);
      Core.EnsureComplete(2050);
    }
    this.Story.MapItemQuest(2051, "necrodungeon", 1017, 5);
    this.Story.MapItemQuest(2051, "necrodungeon", 1006);
    if (!this.Story.QuestProgression(2052)) {
      Core.EnsureAccept(2052);
      Core.GetMapItem(1007, 1, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Slimeskull", "Vial of Slime Scent", 9);
      Core.EnsureComplete(2052);
    }
    if (!this.Story.QuestProgression(2053)) {
      Core.EnsureAccept(2053);
      Core.GetMapItem(1008, 1, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Doom Crawler", "Doomcrawler Destroyed", 1);
      Core.EnsureComplete(2053);
    }
    if (!this.Story.QuestProgression(2054)) {
      Core.EnsureAccept(2054);
      Core.GetMapItem(1009, 1, "necrodungeon");
      Core.GetMapItem(1018, 8, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Ghoul", "Chunk of Crawler Food", 8);
      Core.EnsureComplete(2054);
    }
    if (!this.Story.QuestProgression(2055)) {
      Core.EnsureAccept(2055);
      Core.GetMapItem(1010, 1, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Necropolis Soldier", "Bony Elevator Key", 1);
      Core.EnsureComplete(2055);
    }
    if (!this.Story.QuestProgression(2056)) {
      Core.EnsureAccept(2056);
      Core.JumpWait();
      Core.KillMonster("necrodungeon", "r18", "Down", "*", "1 Floor Descended", 10);
      Core.EnsureComplete(2056);
    }
    this.Story.MapItemQuest(2057, "necrodungeon", 1016, 5);
    this.Story.MapItemQuest(2057, "necrodungeon", 1011);
    if (!this.Story.QuestProgression(2058)) {
      Core.EnsureAccept(2058);
      Core.GetMapItem(1012, 1, "necrodungeon");
      Core.HuntMonster("necrodungeon", "Necropolis Soldier", "Soldier Swayed", 7);
      Core.EnsureComplete(2058);
    }
    this.Story.MapItemQuest(2059, "necrodungeon", 1019, 5);
    this.Story.MapItemQuest(2059, "necrodungeon", 1013);
    if (!Bot.Quests.IsUnlocked(2061)) {
      Core.EnsureAccept(2060);
      Core.HuntMonsterMapID("necrodungeon", 49, "Dracolich Head 1 Defeated!");
      Core.HuntMonsterMapID("necrodungeon", 50, "Dracolich Head 2 Defeated!");
      Core.HuntMonsterMapID("necrodungeon", 46, "Dracolich Head 3 Defeated!");
      Core.HuntMonsterMapID("necrodungeon", 47, "Dracolich Head 4 Defeated!");
      Core.HuntMonsterMapID("necrodungeon", 48, "Dracolich Head 5 Defeated!");
      Core.EnsureComplete(2060);
    }
    this.Story.MapItemQuest(2061, "necrodungeon", 1020);
  }
  NecropolisCavern() {
    if (Core.isCompletedBefore(2077)) {
      return;
    }
    this.NecropolisDungeon();
    this.Story.PreLoad(this);
    this.Story.KillQuest(2070, "necrocavern", "Shadowstone Elemental");
    if (!this.Story.QuestProgression(2071)) {
      Core.EnsureAccept(2071);
      Core.GetMapItem(1042, 6, "necrocavern");
      Core.HuntMonster("necrocavern", "Shadow Imp", "Shadow Imp Slain", 6);
      Core.EnsureComplete(2071);
    }
    if (!this.Story.QuestProgression(2072)) {
      Core.EnsureAccept(2072);
      Core.GetMapItem(1044, 1, "necrocavern");
      Core.GetMapItem(1045, 3, "necrocavern");
      Core.HuntMonster("necrocavern", "Shadow Imp", "Shadow Ink Obtained", 5);
      Core.HuntMonster("necrocavern", "Shadowstone Elemental", "Inkstone Obtained", 1);
      Core.EnsureComplete(2072);
    }
    this.Story.KillQuest(2073, "necrocavern", "Shadowstone Elemental");
    if (!this.Story.QuestProgression(2074)) {
      Core.EnsureAccept(2074);
      Core.HuntMonster("necrocavern", "Shadowstone Elemental", "Rock Intruder Shattered", 3);
      Core.HuntMonster("necrocavern", "Shadow Imp", "Imp Invader Slain", 4);
      Core.EnsureComplete(2074);
    }
    this.Story.MapItemQuest(2075, "necrocavern", 1043, 5);
    this.Story.KillQuest(2076, "necrocavern", "Shadow Dragon");
    this.Story.KillQuest(2077, "necrocavern", "Shadowstone Support");
  }
  Thornsgarde() {
    if (Core.isCompletedBefore(7653)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7589)) {
      Core.EnsureAccept(7589);
      Core.HuntMonster("thorngarde", "CryptHacker", "CryptHacker Slain", 4);
      Core.HuntMonster("thorngarde", "NecroDrone", "NecroDrone Slain", 1);
      Core.HuntMonster("thorngarde", "NecroMech", "NecroMech Slain", 1);
      Core.EnsureComplete(7589);
    }
    if (!this.Story.QuestProgression(7590)) {
      Core.EnsureAccept(7590);
      Core.GetMapItem(7485, 5, "thorngarde");
      Core.HuntMonster("thorngarde", "NecroMech", "Deadtech Key", 5);
      Core.EnsureComplete(7590);
    }
    this.Story.KillQuest(7591, "thorngarde", "NecroMech");
    this.Story.KillQuest(7592, "thorngarde", "CryptHacker");
    if (!this.Story.QuestProgression(7593)) {
      Core.EnsureAccept(7593);
      Core.HuntMonster("thorngarde", "CryptHacker", "Cured Meat", 3);
      Core.HuntMonster("thorngarde", "NecroMech", "Bag of Grain", 3);
      Core.HuntMonster("thorngarde", "NecroDrone", "Jug of Water", 5);
      Core.EnsureComplete(7593);
    }
    this.Story.MapItemQuest(7594, "thorngarde", 7486);
    if (!this.Story.QuestProgression(7595)) {
      Core.EnsureAccept(7595);
      Core.GetMapItems([[7487, 1], [7488, 1]], "thorngarde");
      Core.HuntMonster("thorngarde", "NecroDrone", "Kyger\u0027s Bunny", 1);
      Core.EnsureComplete(7595);
    }
    if (!this.Story.QuestProgression(7596)) {
      Core.EnsureAccept(7596);
      Core.GetMapItems([[7489, 1], [7490, 1], [7491, 1]], "thorngarde");
      Core.HuntMonster("thorngarde", "NecroMech", "NecroMech Slain", 3);
      Core.EnsureComplete(7596);
    }
    this.Story.KillQuest(7597, "thorngarde", "CryptHacker");
    if (!this.Story.QuestProgression(7598)) {
      Core.EnsureAccept(7598);
      Core.HuntMonster("thorngarde", "CryptHacker", "CryptHacker Headgear", 1);
      Core.HuntMonster("thorngarde", "NecroDrone", "Deadtech Pieces", 5);
      Core.EnsureComplete(7598);
    }
    if (!this.Story.QuestProgression(7599)) {
      Core.EnsureAccept(7599);
      Core.HuntMonster("thorngarde", "NecroMech", "NecroMech Slain", 5);
      Core.HuntMonster("thorngarde", "CryptHacker", "CryptHacker Slain", 5);
      Core.HuntMonster("thorngarde", "NecroDrone", "NecroDrone Slain", 5);
      Core.EnsureComplete(7599);
    }
    this.Story.KillQuest(7600, "thorngarde", "Zyrus the BioKnight");
    if (!this.Story.QuestProgression(7601)) {
      Core.EnsureAccept(7601);
      Core.HuntMonster("thorngarde", "NecroDrone", "Deadtech Power Core", 7);
      Core.HuntMonster("thorngarde", "NecroMech", "NecroMech Targeting Systems", 5);
      Core.HuntMonster("thorngarde", "CryptHacker", "CryptHacker Circuitry", 15);
      Core.HuntMonster("thorngarde", "Zyrus the BioKnight", "BioKnight Engine", 3);
      Core.EnsureComplete(7601);
    }
  }
  Stonewood() {
    if (Core.isCompletedBefore(7653)) {
      return;
    }
    this.Thornsgarde();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7603, "stonewood", "NecroDrone");
    if (!this.Story.QuestProgression(7604)) {
      Core.EnsureAccept(7604);
      Core.GetMapItem(7510, 6, "stonewood");
      Core.HuntMonster("stonewood", "Doomwood Treeant", "Treeant Pollen", 8);
      Core.EnsureComplete(7604);
    }
    if (!this.Story.QuestProgression(7605)) {
      Core.EnsureAccept(7605);
      Core.HuntMonster("stonewood", "NecroDrone", "Fresh Marrow", 8);
      Core.HuntMonster("stonewood", "NecroMech", "Pristine Wishbone", 1);
      Core.EnsureComplete(7605);
    }
    this.Story.MapItemQuest(7606, "stonewood", 7511, 4);
    this.Story.MapItemQuest(7606, "stonewood", 7512);
    this.Story.KillQuest(7607, "stonewood", "BioKnight");
    this.Story.MapItemQuest(7608, "stonewood", 7513);
  }
  TechDungeon() {
    if (Core.isCompletedBefore(7636)) {
      return;
    }
    this.Stonewood();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7609, "techdungeon", "NecroMech");
    if (!this.Story.QuestProgression(7610)) {
      Core.EnsureAccept(7610);
      Core.GetMapItem(7515, 6, "techdungeon");
      Core.HuntMonster("techdungeon", "Rotting Rat", "Rat Slain", 10);
      Core.EnsureComplete(7610);
    }
    if (!this.Story.QuestProgression(7611)) {
      Core.EnsureAccept(7611);
      Core.KillMonster("techdungeon", "r4", "Left", "DoomBorg Guard", "Guard Armor Piece", 5);
      Core.KillMonster("techdungeon", "r4", "Left", "DoomBorg Guard", "Guard Helm");
      Core.KillMonster("techdungeon", "r4", "Left", "DoomBorg Guard", "Deadtech Polearm");
      Core.EnsureComplete(7611);
    }
    this.Story.MapItemQuest(7612, "techdungeon", 7514);
    this.Story.MapItemQuest(7613, "techdungeon", 7516);
    if (!this.Story.QuestProgression(7614)) {
      Core.EnsureAccept(7614);
      Core.GetMapItem(7517, 1, "techdungeon");
      Core.HuntMonster("techdungeon", "DoomBorg Guard", "Deadtech Guard Slain", 12);
      Core.EnsureComplete(7614);
    }
    this.Story.KillQuest(7615, "techdungeon", "Kalron the Cryptborg");
  }
  StonewoodForest() {
    if (Core.isCompletedBefore(7636)) {
      return;
    }
    this.TechDungeon();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7623)) {
      Core.EnsureAccept(7623);
      Core.GetMapItem(7528, 1, "stonewooddeep");
      Core.EnsureComplete(7623);
      Core.Logger("Cutscene \u003E Wait \u003E Jump \u003E Continue");
      Bot.Wait.ForCellChange("Cut2");
      Core.Sleep(2500);
      Core.JumpWait();
    }
    if (!this.Story.QuestProgression(7624)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(7624);
      Core.KillMonster("stonewooddeep", "r2", "Right", "Asherion", "Defeat Asherion");
      Core.EnsureComplete(7624);
    }
    if (!this.Story.QuestProgression(7625)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(7625);
      Core.GetMapItem(7529, 1, "stonewooddeep");
      Core.EnsureComplete(7625);
      Core.Logger("Cutscene \u003E Wait \u003E Jump \u003E Continue");
      Bot.Wait.ForCellChange("Cut2");
      Core.Sleep(2500);
      Core.JumpWait();
    }
    if (!this.Story.QuestProgression(7626)) {
      Core.EnsureAccept(7626);
      Core.KillMonster("stonewooddeep", "r2", "Right", "Doomwood Treeant", "Sturdy Wood", 8);
      this.Story.MapItemQuest(7626, "stonewooddeep", 7530, 8);
    }
    if (!this.Story.QuestProgression(7627)) {
      Core.EnsureAccept(7627);
      Core.KillMonster("stonewooddeep", "r3", "Right", "Doomwood Treeant", "Area Cleared", 10);
      Core.GetMapItem(7531, 6, "stonewooddeep");
      Core.EnsureComplete(7627);
      Core.Jump("r2");
      Core.Sleep(2500);
      Core.Jump("r3");
    }
    if (!this.Story.QuestProgression(7628)) {
      Core.EnsureAccept(7628);
      Core.KillMonster("stonewooddeep", "r3", "Left", "Target Dummy", "Target Dummy Slain", 6);
      Core.EnsureComplete(7628);
    }
    if (!this.Story.QuestProgression(7629)) {
      Core.EnsureAccept(7629);
      Core.KillMonster("stonewooddeep", "r3", "Right", "Doomwood Slime", "Slime Slain", 10);
      Core.EnsureComplete(7629);
    }
    if (!this.Story.QuestProgression(7630)) {
      Core.EnsureAccept(7630);
      Core.KillMonster("stonewooddeep", "r3", "Right", "Doomwood Slime", "Stolen Armor", 7);
      Core.EnsureComplete(7630);
    }
    if (!this.Story.QuestProgression(7631)) {
      Core.EnsureAccept(7631);
      Core.KillMonster("stonewooddeep", "r7", "Left", "CryptHacker", "Crypthacker Slain", 10);
      Core.KillMonster("stonewooddeep", "r7", "Left", "CryptHacker", "Unidentified Clue");
      Core.EnsureComplete(7631);
    }
    this.Story.KillQuest(7632, "stonewooddeep", "CryptHacker");
    if (!this.Story.QuestProgression(7633)) {
      Core.EnsureAccept(7633);
      Core.KillMonster("stonewooddeep", "r3", "Right", "Doomwood Slime", "Acid Ooze", 6);
      Core.KillMonster("stonewooddeep", "r7", "Right", "NecroDrone", "Explosive Tech", 6);
      Core.EnsureComplete(7633);
    }
    this.Story.MapItemQuest(7634, "stonewooddeep", 7532);
    if (!this.Story.QuestProgression(7635)) {
      this.Story.MapItemQuest(7635, "stonewooddeep", 7533);
      Core.Logger("Cutscene \u003E Wait \u003E Jump \u003E Continue");
      Bot.Wait.ForCellChange("Cut2");
      Core.Sleep(2500);
      Core.JumpWait();
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7636, "stonewooddeep", "Sir Kut");
  }
  TechFortress() {
    if (Core.isCompletedBefore(7653)) {
      return;
    }
    this.StonewoodForest();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7637, "techfortress", "CryptHacker");
    this.Story.KillQuest(7638, "techfortress", "NecroDrone");
    this.Story.KillQuest(7639, "techfortress", "CryptHacker");
    if (!this.Story.QuestProgression(7640)) {
      Core.EnsureAccept(7640);
      Core.GetMapItem(7561, 1, "techfortress");
      Core.HuntMonster("techfortress", "NecroDrone", "Flare", 1);
      Core.EnsureComplete(7640);
    }
    if (!this.Story.QuestProgression(7641)) {
      Core.EnsureAccept(7641);
      Core.HuntMonster("techfortress", "NecroDrone", "NecroMedals", 5);
      Core.EnsureComplete(7641);
    }
    this.Story.KillQuest(7642, "techfortress", "NecroMech");
    this.Story.KillQuest(7643, "techfortress", "CPU");
    this.Story.KillQuest(7644, "techfortress", "DoomBorg Guard");
    this.Story.KillQuest(7645, "techfortress", "DoomBorg Guard");
    this.Story.KillQuest(7646, "techfortress", "Vortrix");
    this.Story.KillQuest(7653, "techfortress", "MechaVortrix");
  }
  AQWZombies() {
    if (Core.isCompletedBefore(2128)) {
      return;
    }
    this.TechFortress();
    this.Story.PreLoad(this);
    this.Story.KillQuest(2093, "doomhaven", "Skeletal Soldier", false);
    if (Bot.Quests.CanComplete(2093)) {
      Core.EnsureComplete(2093);
    }
    this.Story.KillQuest(2094, "doomhaven", "Skeletal Ice Mage");
    this.Story.KillQuest(2095, "doomhaven", "Angry Undead Giant");
    this.Story.MapItemQuest(2096, "doomhaven", 1174, 5);
    this.Story.KillQuest(2097, "doomhaven", "Skeletal Viking");
    for (const Quest of __iter([2117, 2120, 2121, 2122, 2123, 2119])) {
      this.Story.ChainQuest(Quest);
      Bot.Wait.ForQuestComplete(Quest);
    }
    this.Story.KillQuest(2124, "doomwar", "Angry Zombie");
    this.Story.KillQuest(2125, "doomwar", "Zombie Dragon");
    if (!this.Story.QuestProgression(2126)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(2126);
      Core.KillMonster("doomwar", "r5", "Left", "*", "Fallen Friend Defeated", 4);
      Core.EnsureComplete(2126);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(2127, "doomwar", "Zombie King Alteon");
    this.Story.KillQuest(2128, "sepulchure", "Dark Sepulchure");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreDoomwood();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
