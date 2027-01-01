// Transpiled by AQMS Roslyn AST Transpiler from Story/AriaGreenhouse.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");

var AriaGreenhouse = globalThis.AriaGreenhouse = class AriaGreenhouse {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.Nature();
    this.Water();
    this.Fire();
    this.Energy();
    this.Kylokos();
    this.Darkness();
  }
  Nature() {
    if (Core.isCompletedBefore(10188)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(10179, "faerie", [14392, 14393]);
    if (!this.Story.QuestProgression(10180)) {
      Core.HuntMonsterQuest(10180, ["pines", "Red Shell Turtle", ClassType.Farm]);
    }
    Core.AddDrop(Core.QuestRewards(10181));
    if (!this.Story.QuestProgression(10181)) {
      Core.EnsureAccept(10181);
      Core.GetMapItem(14394, 1, "cloister");
      Core.HuntMonster("cloister", "Karasu", "Karasu Plucked", 5);
      Core.EnsureComplete(10181);
    }
    this.Story.MapItemQuest(10182, "darkoviaforest", 14395);
    if (!this.Story.QuestProgression(10183)) {
      Core.HuntMonsterQuest(10183, ["northlands", "Snow Golem", ClassType.Farm]);
    }
    this.Farm.Experience(60);
    if (!this.Story.QuestProgression(10184)) {
      Core.EnsureAccept(10184);
      Core.GetMapItems([[14396, 1], [14397, 1]], "deleuzetundra");
      Core.HuntMonster("deleuzetundra", "Empty Creature", "Empty Critter", 8);
      Core.EnsureComplete(10184);
    }
    if (!this.Story.QuestProgression(10185)) {
      Core.HuntMonsterQuest(10185, ["yokaitreasure", "Quicksilver", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10186)) {
      Bot.Quests.UpdateQuest(9607);
      Core.HuntMonsterQuest(10186, ["hakuwar", "Zakhvatchik", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10187)) {
      Bot.Quests.UpdateQuest(9689);
      Core.HuntMonsterQuest(10187, ["yokairealm", "Mikoto Kukol\u0027nyy", ClassType.Solo]);
    }
    this.Story.MapItemQuest(10188, "vivaldicavern", 14398);
  }
  Water() {
    if (Core.isCompletedBefore(10203)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop(Core.QuestRewards(10193, 10194, 10195, 10196, 10197));
    if (!this.Story.QuestProgression(10189)) {
      Core.HuntMonsterQuest(10189, ["farm", "Scarecrow", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10190)) {
      Core.HuntMonsterQuest(10190, ["pirates", "Fishman Soldier", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10191)) {
      Core.HuntMonsterQuest(10191, ["natatorium", "Merdraconian", ClassType.Farm]);
    }
    this.Farm.Experience(60);
    if (!this.Story.QuestProgression(10192)) {
      Core.EnsureAccept(10192);
      Core.GetMapItem(14399, 1, "feverfew");
      Core.HuntMonster("feverfew", "Coral Creeper", "Creeps Eliminated", 14);
      Core.EnsureComplete(10192);
    }
    if ((!this.Story.QuestProgression(10193) || !Core.CheckInventory("Hyonix\u0027s Treasure Chest"))) {
      Core.HuntMonsterQuest(10193, ["blackseakeep", "Blacksea Pirate Mage", ClassType.Farm]);
    }
    if ((!this.Story.QuestProgression(10194) || !Core.CheckInventory("Sunlit Sea"))) {
      Core.HuntMonsterQuest(10194, ["sunlightzone", "Blighted Water", ClassType.Farm]);
    }
    if ((!this.Story.QuestProgression(10195) || !Core.CheckInventory("Midnight Sea"))) {
      Core.HuntMonsterQuest(10195, ["midnightzone", "Venerated Wraith", ClassType.Farm]);
    }
    if ((!this.Story.QuestProgression(10196) || !Core.CheckInventory("Abyssal Sea"))) {
      Core.HuntMonsterQuest(10196, ["abyssalzone", "Blighted Water", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10197)) {
      Core.Logger("Boss can\u0027t be soloed, so we skip it. Use army to kill it.");
      return;
    }
    this.Story.ChainQuest(10198);
    this.Story.MapItemQuest(10203, "sinclaircove", 14400);
  }
  Fire() {
    if (Core.isCompletedBefore(10213)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(10204)) {
      Core.HuntMonsterQuest(10204, ["greendragon", "Greenguard Dragon", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10205)) {
      Core.HuntMonsterQuest(10205, ["bludrut2", "Fire Elemental", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10206)) {
      Core.HuntMonsterQuest(10206, ["lair", "Water Draconian", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10207)) {
      Core.EnsureAccept(10207);
      Core.GetMapItem(14402, 1, "mafic");
      Core.HuntMonster("mafic", "Living Fire", "Living Fire", 6);
      Core.EnsureComplete(10207);
    }
    if (!this.Story.QuestProgression(10208)) {
      Core.HuntMonsterQuest(10208, ["embersea", "Living Lava", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10209)) {
      Core.HuntMonsterQuest(10209, ["lavarun", "Phedra", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10210)) {
      Core.HuntMonsterQuest(10210, ["firewar", "Uriax", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10211)) {
      Core.EnsureAccept(10211);
      Core.GetMapItem(14403, 11, "fireplanewar");
      Core.HuntMonster("fireplanewar", "Shadefire Onslaught", "Shadefire", 8);
      Core.EnsureComplete(10211);
    }
    if (!this.Story.QuestProgression(10212)) {
      Core.HuntMonsterQuest(10212, ["wartraining", "Fire Champion", ClassType.Solo]);
    }
    this.Story.MapItemQuest(10213, "kingeldfell", 14404);
  }
  Energy() {
    if (Core.isCompletedBefore(10223)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(10214)) {
      Core.HuntMonsterQuest(10214, ["dwarfhold", "Chaos Drow", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10215)) {
      Core.HuntMonsterQuest(10215, ["uppercity", "Drow Assassin", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10216)) {
      Core.HuntMonsterQuest(10216, ["venomvaults", "Chaonslaught Warrior", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10217)) {
      Core.EnsureAccept(10217);
      Core.GetMapItem(14405, 8, "stormtemple");
      Core.HuntMonster("stormtemple", "Chaonslaught Warrior", "Warrior\u0027s Pocket", 6);
      Core.EnsureComplete(10217);
    }
    if (!this.Story.QuestProgression(10218)) {
      Core.HuntMonsterQuest(10218, ["thunderfang", "Tonitru", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10219)) {
      Core.HuntMonsterQuest(10219, ["pride", "Valsarian", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10220)) {
      Core.HuntMonsterQuest(10220, ["balemorale", "Skye Warrior", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10221)) {
      Core.HuntMonsterQuest(10221, ["loughshine", "Energy Elemental", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10222)) {
      Core.HuntMonsterQuest(10222, ["naoisegrave", "Volgritian", ClassType.Solo]);
    }
    this.Story.MapItemQuest(10223, "terminagrove", 14406);
  }
  Kylokos() {
    if (Core.isCompletedBefore(10318)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(10309)) {
      Core.HuntMonsterQuest(10309, ["starfield", "Nova Seed", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10310)) {
      Core.HuntMonsterQuest(10310, ["hedgemaze", "Minotaur", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10311)) {
      Core.HuntMonsterQuest(10311, ["fableforest", "Fire Elemental", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10312)) {
      Core.HuntMonsterQuest(10312, ["ashray", "Kitefin Shark Bait", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10313)) {
      Core.HuntMonsterQuest(10313, ["kolyaban", "Tentacled Darkblood", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10314)) {
      Core.HuntMonsterQuest(10314, ["comet", "Vaderix", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10315)) {
      Core.HuntMonsterQuest(10315, ["atlaspromenade", "Atlas Light Magus", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10316)) {
      Core.HuntMonsterQuest(10316, ["victormatsuri", "Kitsune Himawari", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10317)) {
      Core.HuntMonsterQuest(10317, ["hakuwar", "Long Kukol\u0027nyy", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10318)) {
      Core.HuntMonsterQuest(10318, ["yokaiportal", "Kitsune Spirits", ClassType.Farm]);
    }
  }
  Darkness() {
    if (Core.isCompletedBefore(10834)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(10825)) {
      Core.HuntMonsterQuest(10825, ["well", "Gell Oh No", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10826)) {
      this.Story.MapItemQuest(10826, "mudluk", 16093, 8);
    }
    if (!this.Story.QuestProgression(10827)) {
      this.Story.MapItemQuest(10827, "abaddoncave", 16094, 7);
    }
    if (!this.Story.QuestProgression(10828)) {
      Core.HuntMonsterQuest(10828, ["doomwood", "Weakened Ectomancer", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10829)) {
      this.Story.MapItemQuest(10829, "maul", 16096, 3);
    }
    if (!this.Story.QuestProgression(10830)) {
      Core.HuntMonsterQuest(10830, ["yokaitreasure", "Quicksilver", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10831)) {
      this.Story.MapItemQuest(10831, "ashray", 16098, 2);
    }
    if (!this.Story.QuestProgression(10832)) {
      this.Story.MapItemQuest(10832, "lavarun", 16099);
    }
    if (!this.Story.QuestProgression(10833)) {
      this.Story.MapItemQuest(10833, "terminagrove", 16100);
    }
    if (!this.Story.QuestProgression(10834)) {
      this.Story.MapItemQuest(10834, "greifplayhouse", 16095);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AriaGreenhouse();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
