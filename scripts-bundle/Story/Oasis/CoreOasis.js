// Transpiled by AQMS Roslyn AST Transpiler from Story/Oasis/CoreOasis.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var CoreOasis = globalThis.CoreOasis = class CoreOasis {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  DoAll() {
    this.DuatPalace();
    this.CrocRiver();
    this.CrulonWed();
    this.MeresankhChambers();
    this.CarcossaCabins();
    this.CarcossaCourt();
    this.Whitetigerpoint();
    this.VermillionCliffs();
  }
  CarcossaCourt() {
    if (Core.isCompletedBefore(10785)) {
      return;
    }
    this.CarcossaCabins();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Elite Lightguard", "Luma Lifeform", "Reawakened Priestess", "Discordant Light", "Rigaud the Forsaken", "Eos Soulsworn", "Doomknight Dryden", "The Sunsetter"];
    if (!this.Story.QuestProgression(10778)) {
      Core.HuntMonsterQuest(10778, ["carcossacourt", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10779)) {
      Core.HuntMonsterQuest(10779, ["carcossacourt", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10780)) {
      Core.HuntMonsterQuest(10780, ["carcossacourt", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10781)) {
      Core.HuntMonsterQuest(10781, ["carcossacourt", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10782)) {
      Core.HuntMonsterQuest(10782, ["carcossacourt", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10783)) {
      Core.HuntMonsterQuest(10783, ["carcossacourt", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10784)) {
      Core.HuntMonsterQuest(10784, ["carcossacourt", UseableMonsters[6], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10785)) {
      Core.HuntMonsterQuest(10785, ["carcossacourt", UseableMonsters[7], ClassType.Solo]);
    }
  }
  Whitetigerpoint() {
    if (Core.isCompletedBefore(10329)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Astral Spirit", "Byakko Cub", "Rigel Stray", "Lunar Haze", "Byakko"];
    if (!this.Story.QuestProgression(10320)) {
      Core.HuntMonsterQuest(10320, ["whitetigerpoint", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10321)) {
      this.Story.MapItemQuest(10321, "whitetigerpoint", 14656);
      this.Story.MapItemQuest(10321, "whitetigerpoint", 14657, 2);
    }
    if (!this.Story.QuestProgression(10322)) {
      Core.HuntMonsterQuest(10322, ["whitetigerpoint", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10323)) {
      this.Story.MapItemQuest(10323, "whitetigerpoint", 14658);
      this.Story.MapItemQuest(10323, "whitetigerpoint", 14659, 2);
    }
    if (!this.Story.QuestProgression(10324)) {
      Core.EnsureAccept(10324);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("whitetigerpoint", "Byakko Cub", "Cub Stripes", 6);
      Core.HuntMonster("whitetigerpoint", "Astral Spirit", "Astral Sparkle", 6);
      Core.EnsureComplete(10324);
    }
    if (!this.Story.QuestProgression(10325)) {
      Core.HuntMonsterQuest(10325, ["whitetigerpoint", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10326)) {
      Core.HuntMonsterQuest(10326, ["whitetigerpoint", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10327)) {
      this.Story.MapItemQuest(10327, "whitetigerpoint", 14660);
    }
    if (!this.Story.QuestProgression(10328)) {
      Core.EnsureAccept(10328);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("whitetigerpoint", "Lunar Haze", "Lunar Gaze", 6);
      Core.HuntMonster("whitetigerpoint", "Rigel Stray", "Rigel Radiation", 6);
      Core.EnsureComplete(10328);
    }
    if (!this.Story.QuestProgression(10329)) {
      Core.HuntMonsterQuest(10329, ["whitetigerpoint", UseableMonsters[4], ClassType.Solo]);
    }
  }
  DuatPalace() {
    if (Core.isCompletedBefore(10747)) {
      return;
    }
    this.LOC.Tibicenas();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Sphinx Guardian", "Duat Scorpion", "Royal Sandsea Guard", "Guardian Hound"];
    if (!this.Story.QuestProgression(10741)) {
      Core.HuntMonsterQuest(10741, ["duatpalace", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10742)) {
      Core.HuntMonsterQuest(10742, ["duatpalace", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10743)) {
      Core.HuntMonsterQuest(10743, ["duatpalace", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10744)) {
      Core.HuntMonsterQuest(10744, ["crocriver", "Sobekemsaph ", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10745)) {
      Core.HuntMonsterQuest(10745, ["duatpalace", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10746)) {
      Core.HuntMonsterQuest(10746, ["duatpalace", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10747)) {
      Core.HuntMonsterQuest(10747, ["duatpalace", UseableMonsters[3], ClassType.Farm]);
    }
  }
  CrocRiver() {
    if (Core.isCompletedBefore(9539)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Sobekemsaph", "Loamy Lamia", "Fluvial Lamia", "Golmoth", "Flaming Harpy"];
    if (!this.Story.QuestProgression(9537)) {
      Core.EnsureAccept(9537);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("djinnguard", "Loamy Lamia", "Hissteria Scale", 6);
      Core.HuntMonster("djinnguard", "Fluvial Lamia", "Fluvial Scale", 6);
      Core.EnsureComplete(9537);
    }
    if (!this.Story.QuestProgression(9538)) {
      Core.HuntMonsterQuest(9538, ["djinnguard", UseableMonsters[3], ClassType.Solo], ["djinnguard", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9539)) {
      Core.HuntMonsterQuest(9539, ["crocriver", UseableMonsters[0], ClassType.Solo]);
    }
  }
  CrulonWed() {
    if (Core.isCompletedBefore(9850)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["King Almoravid", "Jaan al Nair", "Silver Elemental"];
    if (!this.Story.QuestProgression(9848)) {
      Core.HuntMonsterQuest(9848, ["djinnguard", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9849)) {
      Core.HuntMonsterQuest(9849, ["towerofmirrors", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(9850)) {
      Core.HuntMonsterQuest(9850, ["crulonwed", UseableMonsters[0], ClassType.Solo]);
    }
  }
  MeresankhChambers() {
    if ((Core.isCompletedBefore(10544) || Core.isCompletedBefore(10545))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Queen Meresankh"];
    if (!Core.IsMember) {
      if (!this.Story.QuestProgression(10544)) {
        Core.HuntMonsterQuest(10544, ["MeresankhChambers", UseableMonsters[0], ClassType.Solo]);
      }
    } else {
      if (!this.Story.QuestProgression(10545)) {
        Core.HuntMonsterQuest(10545, ["MeresankhChambers", UseableMonsters[0], ClassType.Solo]);
      }
    }
  }
  CarcossaCabins() {
    if (Core.isCompletedBefore(10759)) {
      return;
    }
    this.AOR.ForgeCitrinitas();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Citrinitas Elemental", "Citrinitas Match", "Evolved Lifeform", "Doom Leech", "Clementine"];
    if (!this.Story.QuestProgression(10750)) {
      this.Story.MapItemQuest(10750, "carcossacabins", 15859);
      Core.HuntMonsterQuest(10750, ["carcossacabins", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10751)) {
      this.Story.MapItemQuest(10751, "carcossacabins", [15860, 15861]);
      Core.HuntMonsterQuest(10751, ["carcossacabins", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10752)) {
      this.Story.MapItemQuest(10752, "carcossacabins", [15862, 15863]);
    }
    if (!this.Story.QuestProgression(10753)) {
      Core.HuntMonsterQuest(10753, ["carcossacabins", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10754)) {
      this.Story.MapItemQuest(10754, [[15864, 1, "carcossacabins"], [15865, 3, "carcossacabins"]]);
    }
    if (!this.Story.QuestProgression(10755)) {
      Core.HuntMonsterQuest(10755, ["carcossacabins", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10756)) {
      this.Story.MapItemQuest(10756, "carcossacabins", [15866, 15867]);
    }
    if (!this.Story.QuestProgression(10757)) {
      Core.HuntMonsterQuest(10757, ["carcossacabins", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10758)) {
      Core.EnsureAccept(10758);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("carcossacabins", "Evolved Lifeform", "Lifeform\u0027s Cranium", 9);
      Core.HuntMonster("carcossacabins", "Doom Leech", "Leech\u0027s Sucker", 9);
      Core.EnsureComplete(10758);
    }
    if (!this.Story.QuestProgression(10759)) {
      Core.HuntMonsterQuest(10759, ["carcossacabins", UseableMonsters[4], ClassType.Solo]);
    }
  }
  VermillionCliffs() {
    if (Core.isCompletedBefore(10772)) {
      return;
    }
    this.Whitetigerpoint();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Star Sweet", "Tejat Muse Moth", "Dawn Knight", "Vermillion Phoenix", "Suzaku"];
    if (!this.Story.QuestProgression(10765)) {
      Core.EnsureAccept(10765);
      Core.GetMapItem(15885, 6, "vermillioncliffs");
      Core.KillMonster("vermillioncliffs", "r4", "Left", "*", "Sweet Konpeito", 8);
      Core.EnsureComplete(10765);
    }
    if (!this.Story.QuestProgression(10766)) {
      this.Story.MapItemQuest(10766, "vermillioncliffs", 15886, 6);
      Core.HuntMonsterQuest(10766, ["vermillioncliffs", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10767)) {
      Core.EnsureAccept(10767);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("vermillioncliffs", "Star Sweet", "Sugar Star", 6);
      Core.HuntMonster("vermillioncliffs", "Tejat Muse Moth", "Muse Dust", 6);
      Core.EnsureComplete(10767);
    }
    if (!this.Story.QuestProgression(10768)) {
      this.Story.MapItemQuest(10768, "vermillioncliffs", [15887, 15888]);
    }
    if (!this.Story.QuestProgression(10769)) {
      Core.HuntMonsterQuest(10769, ["vermillioncliffs", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10770)) {
      Core.HuntMonsterQuest(10770, ["vermillioncliffs", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10771)) {
      Core.EnsureAccept(10771);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("vermillioncliffs", "Dawn Knight", "Knight\u0027s Shine", 6);
      Core.HuntMonster("vermillioncliffs", "Vermillion Phoenix", "Phoenix Tongue", 6);
      Core.EnsureComplete(10771);
    }
    if (!this.Story.QuestProgression(10772)) {
      Core.HuntMonsterQuest(10772, ["vermillioncliffs", UseableMonsters[4], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreOasis();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
