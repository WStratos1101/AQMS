// Transpiled by AQMS Roslyn AST Transpiler from Story/EtherstormWastes.cs
if (typeof Include === "function") Include("CoreStory.js");

var EtherStormWastes = globalThis.EtherStormWastes = class EtherStormWastes {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.DragonPlane();
    this.FireStorm();
    this.Water();
    this.Wind();
    this.Fire();
    this.Desoloth();
    this.FireStorm();
    this.AirStorm();
    this.WaterStorm();
    this.EarthStorm();
    this.Dragonhame();
    this.DragonHeart();
  }
  DragonPlane() {
    if (Core.isCompletedBefore(1395)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1384, "dragonplane", [682, 683, 684, 685, 686]);
    if (!this.Story.QuestProgression(1385)) {
      Core.EnsureAccept(1385);
      Core.HuntMonster("dragonplane", "Fire Elemental", "Fire Fiber", 3);
      Core.HuntMonster("dragonplane", "Earth Elemental", "Earth Fiber", 3);
      Core.HuntMonster("dragonplane", "Water Elemental", "Water Fiber", 3);
      Core.HuntMonster("dragonplane", "Wind Elemental", "Air Fiber", 3);
      Core.EnsureComplete(1385);
    }
    this.Story.MapItemQuest(1386, "dragonplane", 687, 6);
    this.Story.MapItemQuest(1387, "dragonplane", 688);
    if (!this.Story.QuestProgression(1388)) {
      Core.EnsureAccept(1388);
      Core.HuntMonster("dragonplane", "Earth Elemental", "Earth Elemental Destroyed", 5);
      Core.HuntMonster("dragonplane", "Living Earth", "Living Earth Destroyed", 5);
      Core.EnsureComplete(1388);
    }
    this.Story.MapItemQuest(1389, "dragonplane", 689, 5);
    this.Story.KillQuest(1390, "dragonplane", "Living Earth");
    this.Story.MapItemQuest(1391, "dragonplane", 696, 5);
    this.Story.KillQuest(1392, "dragonplane", "Moganth");
    this.Story.MapItemQuest(1393, "dragonplane", 688);
    if (Core.IsMember) {
      this.Story.MapItemQuest(1394, "dragonplane", 687, 6);
      this.Story.MapItemQuest(1395, "water", 688);
    }
  }
  Water() {
    if (!Core.IsMember) {
      return;
    }
    this.DragonPlane();
    if (Core.isCompletedBefore(1403)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1396)) {
      Core.EnsureAccept(1396);
      Core.HuntMonster("water", "Water Elemental", "Water Elemental Destroyed", 5);
      Core.HuntMonster("water", "Living Water", "Living Water Destroyed", 5);
      Core.EnsureComplete(1396);
    }
    this.Story.MapItemQuest(1397, "water", 690, 6);
    this.Story.KillQuest(1398, "water", "Living Water");
    this.Story.MapItemQuest(1399, "water", 691, 6);
    this.Story.KillQuest(1400, "water", "Udaroth");
    this.Story.MapItemQuest(1401, "dragonplane", 688);
    this.Story.MapItemQuest(1402, "dragonplane", 687, 6);
    this.Story.MapItemQuest(1403, "wind", 688);
  }
  Wind() {
    if (!Core.IsMember) {
      return;
    }
    this.Water();
    if (Core.isCompletedBefore(1411)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1404)) {
      Core.EnsureAccept(1404);
      Core.HuntMonster("wind", "Wind Elemental", "Wind Elemental Destroyed", 8);
      Core.HuntMonster("wind", "Living Air", "Living Air Destroyed", 8);
      Core.EnsureComplete(1404);
    }
    this.Story.MapItemQuest(1405, "wind", 695, 5);
    this.Story.KillQuest(1406, "wind", "Living Air");
    this.Story.MapItemQuest(1407, "wind", 692, 6);
    this.Story.KillQuest(1408, "wind", "Cellot");
    this.Story.MapItemQuest(1409, "dragonplane", 688);
    this.Story.MapItemQuest(1410, "dragonplane", 687, 6);
    this.Story.MapItemQuest(1411, "fire", 688);
  }
  Fire() {
    if (!Core.IsMember) {
      return;
    }
    this.Wind();
    if (Core.isCompletedBefore(1417)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1412)) {
      Core.EnsureAccept(1412);
      Core.HuntMonster("fire", "Fire Elemental", "Fire Elemental Destroyed", 10);
      Core.HuntMonster("fire", "Living Fire", "Living Fire Destroyed", 10);
      Core.EnsureComplete(1412);
    }
    this.Story.MapItemQuest(1413, "fire", 693, 6);
    this.Story.KillQuest(1414, "fire", "Living Fire");
    this.Story.MapItemQuest(1415, "fire", 694, 8);
    this.Story.KillQuest(1416, "fire", "Zellare");
    this.Story.MapItemQuest(1417, "dragonplane", 688);
  }
  Desoloth() {
    if (!Core.IsMember) {
      return;
    }
    this.Fire();
    if (Core.isCompletedBefore(1418)) {
      return;
    }
    if (!this.Story.QuestProgression(1418)) {
      Core.EnsureAccept(1418);
      Core.HuntMonster("desoloth", "Desoloth", "Desoloth Freed!");
      Core.EnsureComplete(1418);
    }
  }
  FireStorm() {
    if (Core.isCompletedBefore(1547)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1532)) {
      Core.EnsureAccept(1532);
      Core.HuntMonster("firestorm", "Sulfur Imp", "Sulfuric Core", 8);
      Core.HuntMonster("firestorm", "Sulfur Imp", "Enchanted Lava Bucket", 1);
      Core.EnsureComplete(1532);
    }
    this.Story.KillQuest(1533, "firestorm", "Living Fire");
    this.Story.MapItemQuest(1542, "firestorm", 784, 13);
    this.Story.MapItemQuest(1543, "firestorm", 785);
    this.Story.MapItemQuest(1545, "firestorm", 786, 20);
    this.Story.KillQuest(1546, "firestorm", "FireStorm Hatchling");
    this.Story.KillQuest(1547, "firestorm", "Ssikari");
  }
  AirStorm() {
    this.FireStorm();
    if (Core.isCompletedBefore(1577)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1571, "airstorm", "Living Air");
    this.Story.MapItemQuest(1572, "airstorm", 827);
    this.Story.MapItemQuest(1573, "airstorm", 823, 10);
    if (!this.Story.QuestProgression(1574)) {
      Core.EnsureAccept(1574);
      Core.HuntMonster("airstorm", "KingCrystal", "Trapped Air Spirit", 1);
      Core.HuntMonster("airstorm", "Air Crystal", "Airy Aether Released", 12);
      Core.EnsureComplete(1574);
    }
    if (!this.Story.QuestProgression(1575)) {
      Core.EnsureAccept(1575);
      Core.GetMapItem(824, 12, "firestorm");
      Core.HuntMonster("firestorm", "Sulfur Imp", "Caustic Pollen", 8);
      Core.EnsureComplete(1575);
    }
    this.Story.KillQuest(1576, "airstorm", "Energy Tornado");
    this.Story.MapItemQuest(1577, "firestorm", 825);
  }
  WaterStorm() {
    this.AirStorm();
    if (Core.isCompletedBefore(1622)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1616, "waterstorm", 840);
    this.Story.MapItemQuest(1616, "waterstorm", 841);
    this.Story.KillQuest(1617, "waterstorm", "Marsh Lurker");
    this.Story.MapItemQuest(1618, "waterstorm", 842, 13);
    if (!this.Story.QuestProgression(1619)) {
      Core.EnsureAccept(1619);
      Core.GetMapItem(843, 10, "waterstorm");
      Core.HuntMonster("waterstorm", "Living Water", "Aqua Vitae", 12);
      Core.HuntMonster("waterstorm", "Living Water", "Water Bubble Burst", 10);
      Core.EnsureComplete(1619);
    }
    if (!this.Story.QuestProgression(1620)) {
      Core.EnsureAccept(1620);
      Core.HuntMonster("waterstorm", "Fishwing", "Vial of Fishwing Venom", 1);
      Core.HuntMonster("waterstorm", "Fishwing", "Fish Wings", 12);
      Core.EnsureComplete(1620);
    }
    if (!this.Story.QuestProgression(1621)) {
      Core.EnsureAccept(1621);
      Core.GetMapItem(844, 3, "waterstorm");
      Core.HuntMonster("waterstorm", "Fishman Soldier", "Shining Fishman Trident", 1);
      Core.HuntMonster("waterstorm", "Marsh Lurker", "Marsh Tribal Totem", 1);
      Core.HuntMonster("waterstorm", "Frogdrake", "Powdered Drake\u0027s Horn", 1);
      Core.EnsureComplete(1621);
    }
    this.Story.KillQuest(1622, "waterstorm", "Deep Dweller");
  }
  EarthStorm() {
    this.WaterStorm();
    if (Core.isCompletedBefore(1639)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1633)) {
      Core.EnsureAccept(1633);
      Core.HuntMonster("earthstorm", "Wind Elemental", "Still Wind", 5);
      Core.HuntMonster("earthstorm", "Water Elemental", "Toxic Water", 5);
      Core.HuntMonster("earthstorm", "Earth Elemental", "Shaken Stones", 5);
      Core.HuntMonster("earthstorm", "Fire Elemental", "Snuffed Flame", 5);
      Core.EnsureComplete(1633);
    }
    if (!this.Story.QuestProgression(1634)) {
      Core.EnsureAccept(1634);
      Core.GetMapItem(860, 3, "earthstorm");
      Core.HuntMonster("earthstorm", "Crystallized Living Fire", "Shattered Heat", 5);
      Core.HuntMonster("earthstorm", "Sapphire Golem", "Aqua Libertas", 5);
      Core.EnsureComplete(1634);
    }
    if (!this.Story.QuestProgression(1635)) {
      Core.EnsureAccept(1635);
      Core.GetMapItem(862, 8, "earthstorm");
      Core.HuntMonster("earthstorm", "Crystalized Jellyfish", "Water Shell Matrix Decoder", 6);
      Core.HuntMonster("earthstorm", "Diamond Golem", "Diamond CrystalCutter", 6);
      Core.EnsureComplete(1635);
    }
    if (!this.Story.QuestProgression(1636)) {
      Core.EnsureAccept(1636);
      Core.GetMapItem(861, 8, "earthstorm");
      Core.GetMapItem(863, 1, "earthstorm");
      Core.HuntMonster("earthstorm", "Shard Spinner", "G Tone", 2);
      Core.HuntMonster("earthstorm", "Shard Spinner", "B Tone", 2);
      Core.HuntMonster("earthstorm", "Shard Spinner", "D Tone", 2);
      Core.HuntMonster("earthstorm", "Shard Spinner", "E Tone", 2);
      Core.HuntMonster("earthstorm", "Emerald Golem", "Greenglass Bells", 8);
      Core.EnsureComplete(1636);
    }
    this.Story.KillQuest(1637, "earthstorm", "Ruby Golem");
    this.Story.KillQuest(1638, "earthstorm", "Amethite");
    this.Story.KillQuest(1639, "earthstorm", "Arradia");
  }
  Dragonhame() {
    if (Core.isCompletedBefore(3522)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(3497, "firestorm", 2646);
    this.Story.KillQuest(3498, "firestorm", "Sulfur Imp");
    this.Story.KillQuest(3499, "shadowfall", "Skeletal Knight");
    this.Story.KillQuest(3501, "fotia", "Femme Cult Worshiper");
    if (!this.Story.QuestProgression(3502)) {
      Core.EnsureAccept(3502);
      Core.HuntMonster("dragonplane", "Earth Elemental", "Core of Earth", 3);
      Core.HuntMonster("dragonplane", "Fire Elemental", "Core of Fire", 3);
      Core.HuntMonster("dragonplane", "Water Elemental", "Core of Water", 3);
      Core.HuntMonster("dragonplane", "Wind Elemental", "Core of Wind", 3);
      Core.EnsureComplete(3502);
    }
    this.Story.KillQuest(3503, "Natatorium", "Merdraconian");
    if (!this.Story.QuestProgression(3504)) {
      Core.EnsureAccept(3504);
      Core.KillMonster("wanders", "r5", "Left", "Lotus Spider", "Lotus Petal", 5);
      Core.KillMonster("wanders", "r2", "Down", "Kalestri Worshiper", "Talisman of Renewal", 5);
      Core.EnsureComplete(3504);
    }
    this.Story.MapItemQuest(3505, "dragonrune", [2649, 2650, 2651, 2652, 2653]);
    this.Story.MapItemQuest(3506, "dragonhame", 2647, 8);
    this.Story.MapItemQuest(3506, "dragonhame", 2648);
    this.Story.KillQuest(3507, "dragonhame", "Infected Dragon");
    this.Story.KillQuest(3509, "dragonhame", "Infected Dragon");
    if (!this.Story.QuestProgression(3511)) {
      Core.EnsureAccept(3511);
      Core.HuntMonster("lair", "Dark Draconian", "Superior Dragon Blood", 3);
      Core.HuntMonster("lair", "Venom Draconian", "Draconian Venom", 3);
      Core.HuntMonster("lair", "Water Draconian", "Draconian Tears", 3);
      Core.HuntMonster("lair", "Wyvern", "Wyvern Scales", 3);
      Core.EnsureComplete(3511);
    }
    this.Story.KillQuest(3512, "lair", "Dark Draconian");
    this.Story.KillQuest(3513, "lair", "Red Dragon");
    if (!this.Story.QuestProgression(3514)) {
      Core.EnsureAccept(3514);
      Core.KillMonster("swordhavenundead", "Enter", "Spawn", "*", "Undead Slain", 13);
      Core.EnsureComplete(3514);
    }
    this.Story.KillQuest(3515, "temple", "Dracolich");
    if (!this.Story.QuestProgression(3516)) {
      Core.EnsureAccept(3516);
      Core.HuntMonster("dragonplane", "Wind Elemental", "Pure Air Essence", 3);
      Core.HuntMonster("dragonplane", "Earth Elemental", "Pure Earth Essence", 3);
      Core.HuntMonster("dragonplane", "Fire Elemental", "Pure Fire Essence", 3);
      Core.HuntMonster("dragonplane", "Water Elemental", "Pure Water Essence", 3);
      Core.EnsureComplete(3516);
    }
    if (!this.Story.QuestProgression(3517)) {
      Core.EnsureAccept(3517);
      Core.HuntMonster("battleundera", "Skeletal Fire Mage", "Undead Fire Marrow", 6);
      Core.HuntMonster("battleundera", "Skeletal Ice Mage", "Undead Ice Marrow", 6);
      Core.EnsureComplete(3517);
    }
    this.Story.KillQuest(3518, "battleundera", "Lich");
    this.Story.KillQuest(3519, "dragonheart", "Zombie Dragon");
    this.Story.KillQuest(3520, "infirmary", "Proto-Earth Dracolich");
    this.Story.ChainQuest(3522);
  }
  DragonHeart() {
    if (Core.isCompletedBefore(3535)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(3523, "dragonheart", 2660, 5);
    this.Story.KillQuest(3524, "dragonheart", "Infected Dragonling");
    this.Story.MapItemQuest(3525, "dragonheart", 2661);
    this.Story.KillQuest(3526, "dragonheart", "Zombie Dragon");
    if (!this.Story.QuestProgression(3527)) {
      Core.EnsureAccept(3527);
      Core.GetMapItem(2662, 1, "dragonheart");
      Core.HuntMonster("dragonheart", "Proto-Water Dracolich", "Water Link Weakened", 5);
      Core.EnsureComplete(3527);
    }
    this.Story.MapItemQuest(3528, "dragonheart", 2663, 7);
    if (!this.Story.QuestProgression(3529)) {
      Core.EnsureAccept(3529);
      Core.GetMapItem(2664, 1, "dragonheart");
      Core.HuntMonster("dragonheart", "Proto-Fire Dracolich", "Fire Link Weakened", 6);
      Core.EnsureComplete(3529);
    }
    this.Story.MapItemQuest(3530, "dragonheart", 2665, 7);
    if (!this.Story.QuestProgression(3531)) {
      Core.EnsureAccept(3531);
      Core.GetMapItem(2666, 1, "dragonheart");
      Core.HuntMonster("dragonheart", "Proto-Earth Dracolich", "Earth Link Weakened", 7);
      Core.EnsureComplete(3531);
    }
    this.Story.MapItemQuest(3532, "dragonheart", 2667, 7);
    if (!this.Story.QuestProgression(3533)) {
      Core.EnsureAccept(3533);
      Core.GetMapItem(2668, 1, "dragonheart");
      Core.HuntMonster("dragonheart", "Proto-Air Dracolich", "Air Link Weakened", 8);
      Core.EnsureComplete(3533);
    }
    if (!this.Story.QuestProgression(3534)) {
      Core.EnsureAccept(3534);
      Core.HuntMonster("dragonheart", "Deluge Dracolich", "Water Link Severed", 1);
      Core.HuntMonster("dragonheart", "Inferno Dracolich", "Fire Link Severed", 1);
      Core.HuntMonster("dragonheart", "Granite Dracolich", "Earth Link Severed", 1);
      Core.HuntMonster("dragonheart", "Tempest Dracolich", "Air Link Severed", 1);
      Core.EnsureComplete(3534);
    }
    this.Story.KillQuest(3535, "dragonheart", "Avatar of Desolich");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EtherStormWastes();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
