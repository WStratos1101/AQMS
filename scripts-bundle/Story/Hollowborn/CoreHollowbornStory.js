// Transpiled by AQMS Roslyn AST Transpiler from Story/Hollowborn/CoreHollowbornStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreHollowbornStory = globalThis.CoreHollowbornStory = class CoreHollowbornStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  DoAll() {
    this.Trygve();
    this.NeoFortress();
    this.ShadowslayerD();
    this.Shadowrealm();
    this.NeoTower();
    this.DawnSanctum();
  }
  Trygve() {
    if (Core.isCompletedBefore(8298)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8289, "trygve", "Vindicator Recruit");
    if (!this.Story.QuestProgression(8290)) {
      Core.EnsureAccept(8290);
      Core.GetMapItem(9036, 1, "trygve");
      Core.HuntMonster("trygve", "Blood Eagle", "Blood Eagle Feather", 9);
      Core.EnsureComplete(8290);
    }
    if (!this.Story.QuestProgression(8291)) {
      Core.EnsureAccept(8291);
      Core.GetMapItem(9037, 1, "trygve");
      Core.HuntMonster("trygve", "Vindicator Recruit", "Armor Chunk", 9);
      Core.EnsureComplete(8291);
    }
    if (!this.Story.QuestProgression(8292)) {
      Core.EnsureAccept(8292);
      Core.GetMapItem(9038, 1, "trygve");
      Core.HuntMonster("trygve", "Rune Boar", "Patch of Boar Hide", 8);
      Core.EnsureComplete(8292);
    }
    if (!this.Story.QuestProgression(8293)) {
      Core.EnsureAccept(8293);
      Core.GetMapItem(9039, 3, "trygve");
      Core.HuntMonster("trygve", "Vindicator Recruit", "Soldiers Pacified", 9);
      Core.EnsureComplete(8293);
    }
    this.Story.MapItemQuest(8294, "trygve", 9040, 8);
    if (!this.Story.QuestProgression(8295)) {
      Core.EnsureAccept(8295);
      Core.HuntMonster("trygve", "Blood Eagle", "Eagle Talon", 9);
      Core.HuntMonster("trygve", "Rune Boar", "Boar Bone", 9);
      Core.EnsureComplete(8295);
    }
    this.Story.KillQuest(8296, "trygve", "Vindicator Recruit");
    if (!this.Story.QuestProgression(8297)) {
      Core.EnsureAccept(8297);
      Core.HuntMonster("trygve", "Blood Eagle", "Creature Bones", 7);
      Core.HuntMonster("trygve", "Vindicator Recruit", "Vindicator Defeated", 7);
      Core.EnsureComplete(8297);
    }
    this.Story.KillQuest(8298, "trygve", "Gramiel");
  }
  NeoFortress() {
    if (Core.isCompletedBefore(9290)) {
      return;
    }
    this.Trygve();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(9281, "neofortress", 11806, 9);
    this.Story.KillQuest(9282, "neofortress", "Vindicator Recruit");
    this.Story.KillQuest(9283, "neofortress", "Vindicator Hound");
    this.Story.KillQuest(9284, "neofortress", "Vindicator Beast");
    this.Story.KillQuest(9285, "neofortress", "Vindicator Soldier");
    this.Story.MapItemQuest(9286, "neofortress", 11807, 5);
    this.Story.KillQuest(9287, "neofortress", "Vindicator General");
    this.Story.KillQuest(9288, "neofortress", "Vindicator Recruit");
    this.Story.KillQuest(9289, "neofortress", "Vindicator General");
    this.Story.MapItemQuest(9290, "neofortress", 11808);
  }
  ShadowslayerD() {
    if (Core.isCompletedBefore(9489)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(9487, "hbchallenge", "Sentient Hollow");
    this.Story.KillQuest(9488, "hbchallenge", "Hollowborn Vampire");
    this.Story.KillQuest(9489, "hbchallenge", "Hollowborn Lycan");
  }
  Shadowrealm() {
    if (Core.isCompletedBefore(9793)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(9783, "bonecastle", "Undead Guard");
    this.Story.KillQuest(9784, "lycan", "Sanguine");
    this.Story.KillQuest(9785, "umbral", "Rapaxi");
    this.Story.KillQuest(9786, "battleundera", "Bone Terror");
    if (!this.Story.QuestProgression(9787)) {
      Core.EnsureAccept(9787);
      Core.KillMonster("shadowrise", "r15", "Left", "Infernal Warrior", "Marred Armor Piece");
      Core.EnsureComplete(9787);
    }
    if (!this.Story.QuestProgression(9788)) {
      Bot.Quests.UpdateQuest(8564);
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9788, "dagerecruit", "Nuckelavee");
    }
    if (!this.Story.QuestProgression(9790)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9790, "darkally", "Underfiend");
    }
    if (!this.Story.QuestProgression(9791)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9791, "yasaris", "Avatar of Anubyx");
    }
    if (!this.Story.QuestProgression(9792)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9792, "wrath", "Gorgorath");
    }
    this.Story.MapItemQuest(9793, "greed", 13314);
  }
  NeoTower() {
    if (Core.isCompletedBefore(9864)) {
      return;
    }
    this.NeoFortress();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Dawn Vindicator Soldier ", "Vindicator Beast", "Vindicator Draconian", "Vindicator Assassin", "Assassin Shade", "Vindicator BeastTamer", "Vindicator Hound", "Vindicator Crystal", "Vindicator Priest"];
    if (!this.Story.QuestProgression(9855)) {
      Core.HuntMonsterQuest(9855, ["neotower", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9856)) {
      Core.HuntMonsterQuest(9856, ["neotower", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9857)) {
      Core.HuntMonsterQuest(9857, ["neotower", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9858)) {
      Core.EnsureAccept(9858);
      Core.GetMapItem(13581, 1, "neotower");
      Core.HuntMonster("neotower", "Vindicator Draconian", "Tower Key", 1);
      Core.EnsureComplete(9858);
    }
    if (!this.Story.QuestProgression(9859)) {
      Core.HuntMonsterQuest(9859, ["neotower", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9860)) {
      Core.HuntMonsterQuest(9860, ["neotower", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9861)) {
      Core.HuntMonsterQuest(9861, ["neotower", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9862)) {
      Core.HuntMonsterQuest(9862, ["neotower", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9863)) {
      Core.EnsureAccept(9863);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("neotower", "Dawn Vindicator Soldier ", "Soldier\u0027s Grace", 8);
      Core.HuntMonster("neotower", "Vindicator Beast", "Beast\u0027s Grace", 8);
      Core.EnsureComplete(9863);
    }
    if (!this.Story.QuestProgression(9864)) {
      Core.HuntMonsterQuest(9864, ["neotower", UseableMonsters[8], ClassType.Solo]);
    }
  }
  DawnSanctum() {
    if (Core.isCompletedBefore(9986)) {
      return;
    }
    this.NeoTower();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Vindicator Soldier", "Hollowborn Soldier", "Vindicator Recruit", "Vindicator Hound", "Hollowborn Hound", "Vindicator Draconian", "Hollowborn Draconian", "Grandmaster Gramiel", "Celestial Gramiel"];
    if (!this.Story.QuestProgression(9977)) {
      Core.HuntMonsterQuest(9977, ["dawnsanctum", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9978)) {
      Core.HuntMonsterQuest(9978, ["dawnsanctum", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9979)) {
      Core.EnsureAccept(9979);
      Core.GetMapItem(13853, 1, "dawnsanctum");
      Core.HuntMonster("dawnsanctum", "Vindicator Recruit", "Recruit\u0027s Brand", 5);
      Core.EnsureComplete(9979);
    }
    if (!this.Story.QuestProgression(9980)) {
      Core.HuntMonsterQuest(9980, ["dawnsanctum", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9981)) {
      Core.EnsureAccept(9981);
      Core.GetMapItem(13854, 1, "dawnsanctum");
      Core.HuntMonster("dawnsanctum", "Hollowborn Hound", "Hollowborn Collar", 6);
      Core.EnsureComplete(9981);
    }
    if (!this.Story.QuestProgression(9982)) {
      Core.HuntMonsterQuest(9982, ["dawnsanctum", UseableMonsters[5], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9983)) {
      Core.HuntMonsterQuest(9983, ["dawnsanctum", UseableMonsters[6], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(9984)) {
      Core.EnsureAccept(9984);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("dawnsanctum", "Vindicator Draconian", "Vindicator Talon", 6);
      Core.HuntMonster("dawnsanctum", "Hollowborn Draconian", "Hollowborn Talon", 6);
      Core.EnsureComplete(9984);
    }
    if (!this.Story.QuestProgression(9985)) {
      Core.HuntMonsterQuest(9985, ["dawnsanctum", UseableMonsters[7], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9986)) {
      Core.HuntMonsterQuest(9986, ["dawnsanctum", UseableMonsters[8], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreHollowbornStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
