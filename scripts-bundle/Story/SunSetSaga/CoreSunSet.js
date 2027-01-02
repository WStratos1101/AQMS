// Transpiled by AQMS Roslyn AST Transpiler from Story/SunSetSaga/CoreSunSet.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");

var CoreSunSet = globalThis.CoreSunSet = class CoreSunSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get COA() { return __singleton("CoreOasis"); }
  set COA(_v) {}
  DoAll() {
    this.TempleofDoom();
  }
  TempleofDoom() {
    this.COA.DoAll();
    if (Core.isCompletedBefore(10845)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Aegis of Order", "Doom Leech", "Emptiness", "Sentinel of Order", "Tainted Paladin"];
    if (!this.Story.QuestProgression(10836)) {
      this.Story.MapItemQuest(10836, "templeofdoom", [16097, 16101], false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("templeofdoom", UseableMonsters[2], "Erased Text", 12);
      Core.EnsureComplete(10836);
    }
    if (!this.Story.QuestProgression(10837)) {
      this.Story.MapItemQuest(10837, "templeofdoom", [16102, 16114], false);
      Core.HuntMonsterQuest(10837, ["templeofdoom", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10838)) {
      this.Story.MapItemQuest(10838, "templeofdoom", [16115, 16116, 16117], false);
      Core.HuntMonsterQuest(10838, ["templeofdoom", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10839)) {
      this.Story.MapItemQuest(10839, "templeofdoom", [16118, 16119]);
    }
    if (!this.Story.QuestProgression(10840)) {
      this.Story.MapItemQuest(10840, "templeofdoom", 16120, false);
      Core.HuntMonsterQuest(10840, ["templeofdoom", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10841)) {
      this.Story.MapItemQuest(10841, "templeofdoom", 16121);
    }
    if (!this.Story.QuestProgression(10842)) {
      this.Story.MapItemQuest(10842, "templeofdoom", [16122, 16123, 16124], false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("templeofdoom", UseableMonsters[2], "Deletion Denied", 18);
      Core.EnsureComplete(10842);
    }
    if (!this.Story.QuestProgression(10843)) {
      this.Story.MapItemQuest(10843, "templeofdoom", 16125, 3);
    }
    if (!this.Story.QuestProgression(10844)) {
      Core.HuntMonsterQuest(10844, ["templeofdoom", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10845)) {
      Core.HuntMonsterQuest(10845, ["templeofdoom", UseableMonsters[3], ClassType.Solo]);
    }
  }
};

