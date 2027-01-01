// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/DarkWarLegionandNation.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var DarkWarLegionandNation = globalThis.DarkWarLegionandNation = class DarkWarLegionandNation {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoBoth();
    Core.SetOptions(false);
  }
  DoBoth() {
    this.DarkWarLegion();
    this.DarkWarNation();
  }
  DarkWarLegion() {
    if (Core.isCompletedBefore(8588)) {
      return;
    }
    this.Story.PreLoad(this);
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
      while (((!Bot.ShouldStop() && (Bot.Map.Name() !== "dagerecruit")) && ((Bot.Player?.Cell) !== "r3"))) {
        if ((Bot.Map.Name() !== "dagerecruit")) {
          Core.Join("dagerecruit");
        }
        if (((Bot.Player?.Cell) !== "r3")) {
          Core.Jump("r3", "Left");
        }
        Core.Sleep();
      }
      Core.KillMonster("dagerecruit", "r3", "Left", "Graython", "Graython Defeated");
      Core.EnsureComplete(8560);
    }
    if (!this.Story.QuestProgression(8561)) {
      Core.EnsureAccept(8561);
      Core.HuntMonster("dagerecruit", "Scared Wildcat", "Wildlife Cleared", 10);
      this.Story.MapItemQuest(8561, "dagerecruit", 9885);
    }
    if (!this.Story.QuestProgression(8562)) {
      Core.EnsureAccept(8562);
      Core.KillMonster("dagerecruit", "Enter", "Spawn", "Dreadfiend", "Void Crystals", 3);
      Core.EnsureComplete(8562);
    }
    if (!this.Story.QuestProgression(8563)) {
      Core.EnsureAccept(8563);
      Core.HuntMonster("dagerecruit", "Scared Wildcat", "Death Charge", 10);
      this.Story.MapItemQuest(8563, "dagerecruit", 9885);
    }
    this.Story.MapItemQuest(8564, "dagerecruit", 9886);
    this.Story.KillQuest(8565, "dagerecruit", "Nuckelavee");
    this.Story.KillQuest(8566, "dagerecruit", "Bloodfiend");
    this.Story.KillQuest(8567, "dagerecruit", "Bloodfiend");
    this.Story.MapItemQuest(8568, "dagerecruit", 9887, 4);
    this.Story.KillQuest(8569, "dagerecruit", "Infernal Fiend");
    this.Story.KillQuest(8570, "dagerecruit", "Smaras");
    if (!this.Story.QuestProgression(8571)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(8571);
      Core.HuntMonster("dagerecruit", "Funa-yurei", "Funa-Yurei Defeated", 10);
      Core.EnsureComplete(8571);
    }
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
    this.Story.KillQuest(8584, "darkwarlegion", "Dreadfiend");
    this.Story.KillQuest(8586, "darkwarlegion", "Dreadfiend");
    this.Story.KillQuest(8587, "darkwarlegion", "Manslayer Fiend");
    this.Story.KillQuest(8588, "darkwarlegion", "Dirtlicker");
  }
  DarkWarNation() {
    if (Core.isCompletedBefore(8583)) {
      return;
    }
    this.LOC.Vath();
    if (!this.Story.QuestProgression(8580)) {
      Core.EnsureAcceptmultiple([8578, 8579]);
      Core.KillMonster("darkwarnation", "Enter", "Spawn", "*", "Legion Badge", 5);
      Core.KillMonster("darkwarnation", "Enter", "Spawn", "*", "Mega Legion Badge", 3);
      Core.EnsureComplete([8578, 8579]);
    }
    this.Story.KillQuest(8580, "darkwarnation", "Legion Doomknight");
    this.Story.KillQuest(8581, "darkwarnation", "Legion Dread Knight");
    this.Story.KillQuest(8582, "darkwarnation", "War");
    this.Story.KillQuest(8583, "darkwarnation", "Dage the Evil");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkWarLegionandNation();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
