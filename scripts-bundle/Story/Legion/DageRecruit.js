// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/DageRecruit.cs
if (typeof Include === "function") Include("CoreStory.js");

var DageRecruitStory = globalThis.DageRecruitStory = class DageRecruitStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CompleteDageRecruit();
    Core.SetOptions(false);
  }
  CompleteDageRecruit() {
    if (!Core.isSeasonalMapActive("dagerecruit")) {
      return;
    }
    if (Core.isCompletedBefore(8575)) {
      return;
    }
    this.Story.PreLoad(this);
    Bot.Drops.Start();
    this.Story.KillQuest(8556, "dagerecruit", "Dark Makai");
    if (!this.Story.QuestProgression(8557)) {
      Core.EnsureAccept(8557);
      Core.KillMonster("dagerecruit", "Enter", "Spawn", "Dreadfiend", "Fiend Energy Collected", 4);
      this.Story.MapItemQuest(8557, "dagerecruit", 9883, 4);
    }
    if (!this.Story.QuestProgression(8558)) {
      Core.EnsureAccept(8558);
      Core.KillMonster("dagerecruit", "Enter", "Spawn", "Dreadfiend", "Dreadfiend Defeated", 6);
      Core.EnsureComplete(8558);
    }
    this.Story.MapItemQuest(8559, "dagerecruit", 9884);
    if (!this.Story.QuestProgression(8560)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(8560);
      Core.KillMonster("dagerecruit", "r3", "Left", "Graython", "Graython Defeated");
      Core.EnsureComplete(8560);
    }
    if (!this.Story.QuestProgression(8561)) {
      Core.EnsureAccept(8561);
      Core.GetMapItem(9885, 1, "dagerecruit");
      Core.HuntMonster("dagerecruit", "Scared Wildcat", "Wildlife Cleared", 10);
      Core.EnsureComplete(8561);
    }
    if (!this.Story.QuestProgression(8562)) {
      Core.EnsureAccept(8562);
      Core.KillMonster("dagerecruit", "Enter", "Spawn", "Dreadfiend", "Void Crystals", 3);
      Core.EnsureComplete(8562);
    }
    this.Story.KillQuest(8563, "dagerecruit", "Scared Wildcat");
    this.Story.MapItemQuest(8564, "dagerecruit", 9886);
    this.Story.KillQuest(8565, "dagerecruit", "Nuckelavee");
    this.Story.KillQuest(8566, "dagerecruit", "Bloodfiend");
    this.Story.KillQuest(8567, "dagerecruit", "Bloodfiend");
    this.Story.MapItemQuest(8568, "dagerecruit", 9887, 4);
    this.Story.KillQuest(8569, "dagerecruit", "Infernal Fiend");
    this.Story.KillQuest(8570, "dagerecruit", "Smaras");
    this.Story.KillQuest(8571, "dagerecruit", "Funa-yurei");
    if (!this.Story.QuestProgression(8572)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(8572);
      Core.HuntMonster("dagerecruit", "Funa-yurei", "Yokai Energy", 4);
      this.Story.MapItemQuest(8572, "dagerecruit", 9888, 4);
      Core.EquipClass(ClassType.Solo);
    }
    this.Story.KillQuest(8573, "dagerecruit", "Shadow Clone");
    this.Story.KillQuest(8574, "dagerecruit", "Shadow Clone");
    if (!this.Story.QuestProgression(8575)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(8575);
      Core.HuntMonster("dagerecruit", "Hebimaru", "Hebimaru Defeated");
      Core.EnsureComplete(8575);
    }
    if (!this.Story.QuestProgression(8576)) {
      Core.EnsureAccept(8576);
      Core.KillMonster("dagerecruit", "Enter", "Spawn", "Dreadfiend", "Dreadfiend Defeated", 6);
      Core.HuntMonster("dagerecruit", "Dark Makai", "Dark Makai Defeated", 6);
      Core.HuntMonster("dagerecruit", "Bloodfiend ", "Bloodfiend Defeated", 6);
      Core.HuntMonster("dagerecruit", "Infernal Fiend", "Infernal Fiend Defeated", 6);
      Core.EnsureComplete(8576);
    }
    if (!this.Story.QuestProgression(8585)) {
      Core.EnsureAccept(8585);
      Core.KillMonster("darkwarlegion", "Enter", "Spawn", "Dreadfiend", "Dreadfiend Defeated", 6);
      Core.EnsureComplete(8585);
    }
    if (!this.Story.QuestProgression(8586)) {
      Core.EnsureAccept(8586);
      Core.KillMonster("darkwarlegion", "Enter", "Spawn", "Dreadfiend", "Nation\u0027s Dread", 5);
      Core.EnsureComplete(8586);
    }
    this.Story.KillQuest(8587, "darkwarlegion", "Manslayer Fiend");
    this.Story.KillQuest(8588, "darkwarlegion", "Dirtlicker");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DageRecruitStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
