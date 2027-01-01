// Transpiled by AQMS Roslyn AST Transpiler from Story/BrightCrystalStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var BrightCrystalStory = globalThis.BrightCrystalStory = class BrightCrystalStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CrystalBrightQuests();
    Core.SetOptions(false);
  }
  CrystalBrightQuests() {
    if (Core.isCompletedBefore(4967)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(4953, "dreamforest", 4326, 5);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(4954)) {
      Core.EnsureAccept(4954);
      Core.HuntMonster("dreamforest", "Crow", "Crows Shooed", 4);
      Core.HuntMonster("dreamforest", "Green Rat", "Rats Shooed", 4);
      Core.EnsureComplete(4954);
    }
    this.Story.MapItemQuest(4955, "dreamforest", 4327, 4);
    this.Story.MapItemQuest(4955, "dreamforest", 4328, 3);
    this.Story.MapItemQuest(4955, "dreamforest", 4329);
    this.Story.MapItemQuest(4956, "northpointe", 4330);
    this.Story.MapItemQuest(4957, "dreamforest", 4331, 5);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(4958, "dreamforest", "Crow");
    this.Story.MapItemQuest(4959, "dreamforest", 4332);
    this.Story.MapItemQuest(4960, "dreamforest", 4333, 6);
    this.Story.MapItemQuest(4960, "dreamforest", 4334);
    if (!this.Story.QuestProgression(4961)) {
      Core.EnsureAccept(4961);
      Core.HuntMonster("dreamforest", "Acrobat", "Acrobat Defeated", 4);
      Core.HuntMonster("dreamforest", "Acrobat", "Midway Ticket", 1);
      Core.EnsureComplete(4961);
    }
    if (!this.Story.QuestProgression(4962)) {
      Core.EnsureAccept(4962);
      Core.HuntMonster("dreamforest", "Acrobat", "Acrobats Know Nothing", 3);
      Core.HuntMonster("dreamforest", "Fire Dancer", "Fire Dancers Seem Confused", 3);
      Core.HuntMonster("dreamforest", "Elephant Trainer", "Trainers Haven\u0027t Seen Him", 3);
      Core.EnsureComplete(4962);
    }
    if (!this.Story.QuestProgression(4963)) {
      Core.EnsureAccept(4963);
      Core.HuntMonsterMapID("dreamforest", 19, "Prize Ticket", 10);
      Core.EnsureComplete(4963);
    }
    if (!this.Story.QuestProgression(4964)) {
      Core.EnsureAccept(4964);
      Core.HuntMonster("dreamforest", "Living Shadow", "Shadows", 4);
      Core.HuntMonsterMapID("dreamforest", 9, "Darkness", 4);
      Core.EnsureComplete(4964);
    }
    this.Story.MapItemQuest(4965, "dreamforest", 4335, 10);
    if (!this.Story.QuestProgression(4967)) {
      Core.EnsureAccept(4967);
      Core.HuntMonsterMapID("dreamforest", 23, "Geist Defeated");
      Core.EnsureComplete(4967);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BrightCrystalStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
