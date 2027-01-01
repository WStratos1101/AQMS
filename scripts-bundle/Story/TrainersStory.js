// Transpiled by AQMS Roslyn AST Transpiler from Story/TrainersStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var WarMonger = globalThis.WarMonger = class WarMonger {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Trainers();
    Core.SetOptions(false);
  }
  Trainers() {
    if (Core.isCompletedBefore(10177)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Zardman Grunt", "Zardman Hunter", "Trobble", "LeatherWing", "Dwakel Blaster", "Inquisitor Guard", "Inquisitor Captain", "Frogzard", "Slime", "Spider", "Wolf", "Chaorrupted Bear", "Chaorrupted Wolf", "Rock Elemental", "River Fishman", "Undead Berserker", "Thrax Ironhide", "Ogug Stoneaxe", "Horc Warrior", "Skeletal Warrior", "Castle Wraith", "Bone Terror", "Eldritch Stalker", "Terrarsite", "Shadefire Onslaught", "Ashray Fisherman", "Kitefin Shark Bait", "Lightguard Paladin", "Noble\u0027s Knight", "Garde Wraith", "Undead Garde ", "Warlord Harley"];
    if (!this.Story.QuestProgression(10156)) {
      Core.EnsureAccept(10156);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("forest", "Zardman Grunt", "Grunt\u0027s Tooth", 5);
      Core.HuntMonster("forest", "Zardman Hunter", "Hunter\u0027s Tooth");
      Core.EnsureComplete(10156);
    }
    if (!this.Story.QuestProgression(10157)) {
      Core.EnsureAccept(10157);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("guru", "Trobble", "Trobble Fluff", 4);
      Core.HuntMonster("guru", "LeatherWing", "Leatherwing Feathers", 4);
      Core.EnsureComplete(10157);
    }
    if (!this.Story.QuestProgression(10158)) {
      Core.HuntMonsterQuest(10158, ["crashsite", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10159)) {
      Core.EnsureAccept(10159);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("citadel", "Inquisitor Guard", "Guard\u0027s Helm", 5);
      Core.HuntMonster("citadel", "Inquisitor Captain", "Captain\u0027s Hood");
      Core.EnsureComplete(10159);
    }
    if (!this.Story.QuestProgression(10160)) {
      Core.EnsureAccept(10160);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("greenguardwest", "Frogzard", "Frogzard Glands", 5);
      Core.HuntMonster("greenguardwest", "Slime", "Slime Goo", 5);
      Core.EnsureComplete(10160);
    }
    if (!this.Story.QuestProgression(10161)) {
      Core.EnsureAccept(10161);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("greenguardeast", "Spider", "Spider Venom", 4);
      Core.HuntMonster("greenguardeast", "Wolf", "Wolf\u0027s Blood", 4);
      Core.EnsureComplete(10161);
    }
    if (!this.Story.QuestProgression(10162)) {
      Core.EnsureAccept(10162);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("forestchaos", "Chaorrupted Bear", "Chaorrupted Bear Innards");
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("forestchaos", "Chaorrupted Wolf", "Chaorrupted Wolf Innards", 5);
      Core.EnsureComplete(10162);
    }
    if (!this.Story.QuestProgression(10163)) {
      Core.HuntMonsterQuest(10163, ["bludrut", UseableMonsters[13], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10164)) {
      Core.HuntMonsterQuest(10164, ["river", UseableMonsters[14], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10165)) {
      Core.HuntMonsterQuest(10165, ["marsh2", UseableMonsters[15], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10166)) {
      Core.HuntMonsterQuest(10166, ["marsh2", UseableMonsters[16], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10167)) {
      Core.HuntMonsterQuest(10167, ["greenguardwest", UseableMonsters[17], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10168)) {
      Core.HuntMonsterQuest(10168, ["orctown", UseableMonsters[18], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10169)) {
      Core.HuntMonsterQuest(10169, ["battleundera", UseableMonsters[19], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10170)) {
      Core.HuntMonsterQuest(10170, ["Castle", UseableMonsters[20], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10171)) {
      Core.HuntMonsterQuest(10171, ["battleundera", UseableMonsters[21], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10172)) {
      Core.EnsureAccept(10172);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("deepforest", "Eldritch Stalker", "Stalker\u0027s Eye", 8);
      Core.HuntMonster("deepforest", "Terrarsite", "Terrasite\u0027s Maw", 8);
      Core.EnsureComplete(10172);
    }
    if (!this.Story.QuestProgression(10173)) {
      Core.HuntMonsterQuest(10173, ["FirePlaneWar", UseableMonsters[24], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10174)) {
      Core.EnsureAccept(10174);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("ashray", "Ashray Fisherman", "Fisherman\u0027s Hook", 8);
      Core.HuntMonster("ashray", "Kitefin Shark Bait", "Sharkbait Chunk", 8);
      Core.EnsureComplete(10174);
    }
    if (!this.Story.QuestProgression(10175)) {
      Core.EnsureAccept(10175);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("balemorale", "Lightguard Paladin", "Paladin\u0027s Apology", 8);
      Core.HuntMonster("balemorale", "Noble\u0027s Knight", "Knight\u0027s Apology", 8);
      Core.EnsureComplete(10175);
    }
    if (!this.Story.QuestProgression(10176)) {
      Core.EnsureAccept(10176);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("liatarahill", "Garde Wraith", "Wraith Exorcised", 8);
      Core.HuntMonster("liatarahill", "Undead Garde ", "Undead Exorcised", 8);
      Core.EnsureComplete(10176);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WarMonger();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
