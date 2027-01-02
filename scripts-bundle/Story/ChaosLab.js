// Transpiled by AQMS Roslyn AST Transpiler from Story/ChaosLab.cs
if (typeof Include === "function") Include("CoreStory.js");

var ChaosLabStory = globalThis.ChaosLabStory = class ChaosLabStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.ChaosLabQuests();
    Core.SetOptions(false);
  }
  ChaosLabQuests() {
    if (Core.isCompletedBefore(3567)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(3556, "chaoslab", [2704, 2706, 2707, 2708]);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(3557, "chaoslab", "Chaos Alina");
    this.Story.KillQuest(3558, "chaoslab", "Chaorrupted Moglin");
    this.Story.KillQuest(3559, "chaoslab", "Chaos Alina");
    this.Story.KillQuest(3560, "chaoslab", "Chaorrupted Moglin");
    this.Story.KillQuest(3561, "chaoslab", "Chaos Beleen");
    this.Story.KillQuest(3562, "chaoslab", "Chaos Cysero");
    this.Story.KillQuest(3563, "chaoslab", "Chaos Artix");
    this.Story.MapItemQuest(3564, "chaoslab", 2705);
    this.Story.KillQuest(3565, "chaoslab", "Chaotic Server Hamster");
    if (!this.Story.QuestProgression(3566)) {
      Core.EnsureAccept(3566);
      Core.HuntMonster("chaoslab", "Chaos Alina", "Alina Cleansed", 1);
      Core.HuntMonster("chaoslab", "Chaos Beleen", "Beleen Cleansed", 1);
      Core.HuntMonster("chaoslab", "Chaos Cysero", "Cysero Cleansed", 1);
      Core.HuntMonster("chaoslab", "Chaos Artix", "Artix Cleansed", 1);
      Core.EnsureComplete(3566);
    }
    this.Story.KillQuest(3567, "chaoslab", "Ultra Chaotic Server Hamster");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChaosLabStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
