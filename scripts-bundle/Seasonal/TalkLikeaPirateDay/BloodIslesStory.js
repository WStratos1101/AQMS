// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/BloodIslesStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BloodIsles = globalThis.BloodIsles = class BloodIsles {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoStory();
    Core.SetOptions(false);
  }
  DoStory() {
    let UseableMonsters = ["Blood Moon Pirate", "Drowned Werewolf", "Vampiric Lamprey", "Drowned Vampire", "Blood Veil Pirate", "Drowned Horde", "Bloodthirsty Bonnie", "Sea King Kurok", "Merpyre", "Feral Flintfang"];
    if ((Core.isCompletedBefore(9885) || !Core.isSeasonalMapActive("piratebloodhub"))) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    if (!Bot.Quests.IsUnlocked(9870)) {
      Core.EnsureAccept(9868);
      Core.KillMonster("piratevampire", "r2", "left", "*", "Vampire Pirate Medal", 5);
      Core.EnsureComplete(9868);
    }
    this.Story.KillQuest(9870, "piratevampire", UseableMonsters[1]);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9871, "piratevampire", UseableMonsters[9], false);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(9876, "bloodisles", UseableMonsters[0]);
    this.Story.KillQuest(9877, "bloodisles", UseableMonsters[1]);
    if (!this.Story.QuestProgression(9878)) {
      Core.EnsureAccept(9878);
      Core.GetMapItem(13655, 1, "bloodisles");
      Core.HuntMonster("bloodisles", "Vampiric Lamprey", "Lamprey Fang", 12);
      Core.EnsureComplete(9878);
    }
    this.Story.KillQuest(9879, "bloodisles", UseableMonsters[3]);
    if (!this.Story.QuestProgression(9880)) {
      Core.EnsureAccept(9880);
      Core.GetMapItem(13656, 1, "bloodisles");
      Core.HuntMonster("bloodisles", "Blood Veil Pirate", "Bloodshot Eye", 6);
      Core.EnsureComplete(9880);
    }
    if (!this.Story.QuestProgression(9881)) {
      Core.EnsureAccept(9881);
      Core.GetMapItem(13657, 1, "bloodisles");
      Core.HuntMonster("bloodisles", "Drowned Horde", "Horde\u0027s Gold Ring", 6);
      Core.EnsureComplete(9881);
    }
    this.Story.KillQuest(9882, "bloodisles", [UseableMonsters[2], UseableMonsters[5]]);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9883, "bloodisles", UseableMonsters[6], false);
    this.Story.KillQuest(9884, "bloodisles", UseableMonsters[7], false);
    this.Story.KillQuest(9885, "bloodisles", UseableMonsters[8], false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodIsles();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
