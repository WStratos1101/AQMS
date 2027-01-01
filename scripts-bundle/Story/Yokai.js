// Transpiled by AQMS Roslyn AST Transpiler from Story/Yokai.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var YokaiQuests = globalThis.YokaiQuests = class YokaiQuests {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Quests();
    Core.SetOptions(false);
  }
  Quests(NoPirate = true) {
    this.ShogunWar();
    this.ShinrinGrove();
    this.Shadowfortress();
  }
  ShogunWar() {
    if (Core.isCompletedBefore(6459)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.Logger("ShogunWar Quest line");
    if (!this.Story.QuestProgression(6450)) {
      Core.EnsureAccept(6450);
      Core.HuntMonster("ShogunWar", "Shadow Samurai", "Shadow Medallions", 5);
      Core.EnsureComplete(6450);
    }
    if (!this.Story.QuestProgression(6451)) {
      Core.EnsureAccept(6451);
      Core.HuntMonsterMapID("ShogunWar", 8, "Kijimuna Pollen", 4);
      Core.HuntMonsterMapID("ShogunWar", 7, "Reishi Spores", 4);
      Core.EnsureComplete(6451);
    }
    this.Story.MapItemQuest(6452, "ShogunWar", 5956, 5);
    this.Story.KillQuest(6453, "ShogunWar", "Shadow Samurai");
    this.Story.KillQuest(6454, "ShogunWar", "Bamboo Treeant");
    this.Story.KillQuest(6455, "ShogunWar", "Shadow Samurai");
    this.Story.MapItemQuest(6456, "ShogunWar", [5957, 5958, 5959, 5960]);
    this.Story.KillQuest(6457, "ShogunWar", "Reishi");
    this.Story.KillQuest(6458, "ShogunWar", "Bamboo Treeant");
    if (!this.Story.QuestProgression(6459)) {
      Core.EnsureAccept(6459);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonsterMapID("ShogunWar", 25, "Orochi Defeated");
      Core.EnsureComplete(6459);
    }
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(6460, "ShogunWar", "Shadow Samurai");
    if (!this.Story.QuestProgression(6461)) {
      Core.EnsureAccept(6461);
      Core.HuntMonster("shogunwar", "Kijimuna", "Kijimuna Pollen", 3);
      Core.HuntMonster("shogunwar", "Reishi", "Glowing Mushroom Cap", 3);
      Core.HuntMonster("shogunwar", "Bamboo Treeant", "Bamboo Leaf", 3);
      Core.EnsureComplete(6461);
    }
  }
  ShinrinGrove() {
    if (Core.isCompletedBefore(6472)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.Logger("ShinrinGrove Quest line");
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(6462)) {
      Core.EnsureAccept(6462);
      Core.HuntMonster("shinringrove", "Kame", "Kame Defeated");
      Core.EnsureComplete(6462);
    }
    if (!this.Story.QuestProgression(6463)) {
      Core.EnsureAccept(6463);
      Core.HuntMonster("shinringrove", "Reishi", "Reishi Caps", 6);
      Core.HuntMonster("shinringrove", "Tsurubebi", "Tsurubebi Flame", 3);
      Core.EnsureComplete(6463);
    }
    if (!this.Story.QuestProgression(6464)) {
      Core.EnsureAccept(6464);
      Core.EquipClass(ClassType.Solo);
      this.Story.MapItemQuest(6464, "shinringrove", 5962);
      Core.Sleep();
      Core.KillMonster("shinringrove", "r4a", "Left", "Otoroshi", "Otoroshi Defeated");
      Core.EnsureComplete(6464);
    }
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(6465)) {
      Core.EnsureAccept(6465);
      Core.GetMapItem(5964, 5, "greenshell");
      Core.HuntMonster("greenshell", "Tsurubebi", "Tsurubebi Extinguished", 5);
      Core.EnsureComplete(6465);
    }
    this.Story.KillQuest(6466, "greenshell", "Tsukumogami");
    this.Story.KillQuest(6467, "shinringrove", "Kodama");
    this.Story.KillQuest(6468, "shinringrove", "Moglinberry Bush");
    if (!this.Story.QuestProgression(6469)) {
      Core.EnsureAccept(6469);
      Core.GetMapItem(5965, 8, "greenshell");
      Core.HuntMonster("shinringrove", "Reishi", "Luminous Spores", 6);
      Core.EnsureComplete(6469);
    }
    if (!this.Story.QuestProgression(6470)) {
      Core.EnsureAccept(6470);
      Core.GetMapItem(5966, 1, "greenshell");
      Core.HuntMonster("greenshell", "Merdraconian", "Merdraconians Slain", 3);
      Core.EnsureComplete(6470);
    }
    this.Story.MapItemQuest(6471, "greenshell", 5967);
    if (!this.Story.QuestProgression(6472)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(6472);
      Core.HuntMonster("greenshell", "Nagami", "Nagami Defeated");
      Core.EnsureComplete(6472);
    }
    if (!this.Story.QuestProgression(6473)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(6473);
      Core.HuntMonster("shinringrove", "Moglinberry Bush", "Moglinberry Bushels ", 8);
      Core.HuntMonster("shinringrove", "Reishi", "Reishi Caps", 6);
      Core.EnsureComplete(6473);
    }
  }
  Shadowfortress() {
    if (Core.isCompletedBefore(6494)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.Logger("Shadowfortress Quest line");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(6474, "heiwavalley", "Abumi Guchi");
    if (!this.Story.QuestProgression(6475)) {
      Core.EnsureAccept(6475);
      Core.HuntMonster("heiwavalley", "Shadow Samurai", "Pilfered Armor", 5);
      Core.HuntMonster("heiwavalley", "Shadow Samurai", "Stolen Sword", 5);
      Core.EnsureComplete(6475);
    }
    if (!this.Story.QuestProgression(6476)) {
      Core.EnsureAccept(6476);
      Core.GetMapItem(5968, 6, "heiwavalley");
      Core.HuntMonster("heiwavalley", "Kosenjobi", "Kosenjobi Flame", 6);
      Core.EnsureComplete(6476);
    }
    this.Story.KillQuest(6477, "heiwavalley", "Goryo");
    if (!this.Story.QuestProgression(6478)) {
      Core.EnsureAccept(6478);
      Core.HuntMonster("heiwavalley", "Kosenjobi", "Spectral Heat", 5);
      this.Story.BuyQuest(6478, "heiwavalley", 1608, "Wasabi");
    }
    this.Story.KillQuest(6479, "heiwavalley", "Abumi Guchi");
    this.Story.KillQuest(6480, "heiwavalley", "Inugami");
    if (!this.Story.QuestProgression(6481)) {
      Core.EnsureAccept(6481);
      Core.HuntMonster("heiwavalley", "Inugami", "Spirit Eyes", 4);
      this.Story.MapItemQuest(6481, "heiwavalley", 5970, 8);
    }
    this.Story.MapItemQuest(6482, "heiwavalley", 5971);
    this.Story.MapItemQuest(6482, "heiwavalley", 5972, 8);
    if (!this.Story.QuestProgression(6483)) {
      Core.EnsureAccept(6483);
      Core.HuntMonsterMapID("heiwavalley", 15, "Onryo Slain");
      Core.EnsureComplete(6483);
    }
    this.Story.KillQuest(6485, "shadowfortress", "Restless Spirit");
    this.Story.KillQuest(6486, "shadowfortress", "Shadow Samurai");
    this.Story.MapItemQuest(6487, "shadowfortress", 5973);
    if (!this.Story.QuestProgression(6488)) {
      Core.EnsureAccept(6488);
      Core.GetMapItem(5974, 1, "shadowfortress");
      Core.HuntMonster("shadowfortress", "Living Shadow", "Shadow Essence", 7);
      Core.EnsureComplete(6488);
    }
    this.Story.KillQuest(6489, "shadowfortress", "Shadow Samurai");
    if (!this.Story.QuestProgression(6490)) {
      Core.EnsureAccept(6490);
      Core.GetMapItem(5975, 7, "shadowfortress");
      Core.HuntMonster("shadowfortress", "Creeping Shadow", "Shadows Slain", 7);
      Core.EnsureComplete(6490);
    }
    this.Story.KillQuest(6491, "shadowfortress", "7th Head of Orochi");
    this.Story.MapItemQuest(6492, "shadowfortress", [5976, 5979]);
    if (!this.Story.QuestProgression(6493)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(6493);
      Core.HuntMonster("shadowfortress", "6th Head of Orochi", "6th Head Defeated");
      Core.HuntMonster("shadowfortress", "5th Head of Orochi", "5th Head Defeated");
      Core.HuntMonster("shadowfortress", "4th Head of Orochi", "4th Head Defeated");
      Core.HuntMonster("shadowfortress", "3rd Head of Orochi", "3rd Head Defeated");
      Core.HuntMonster("shadowfortress", "2nd Head of Orochi", "2nd Head Defeated");
      Core.HuntMonster("shadowfortress", "1st Head of Orochi", "1st Head Defeated");
      this.Story.MapItemQuest(6493, "shadowfortress", 5977);
    }
    if (!this.Story.QuestProgression(6494)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(6494);
      Core.HuntMonsterMapID("shadowfortress", 31, "Jaaku Defeated");
      Core.EnsureAccept(6494);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
