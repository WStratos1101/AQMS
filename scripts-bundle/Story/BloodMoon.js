// Transpiled by AQMS Roslyn AST Transpiler from Story/BloodMoon.cs
if (typeof Include === "function") Include("CoreStory.js");

var BloodMoon = globalThis.BloodMoon = class BloodMoon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BloodMoonSaga();
    Core.SetOptions(false);
  }
  BloodMoonSaga() {
    if (Core.isCompletedBefore(6067)) {
      return;
    }
    this.BloodMoonMap();
    this.Maxius();
  }
  BloodMoonMap() {
    if (Core.isCompletedBefore(6058)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6048, "bloodmoon", 5451);
    this.Story.KillQuest(6048, "bloodmoon", "Darkness");
    this.Story.KillQuest(6049, "bloodmoon", "Constantin");
    this.Story.MapItemQuest(6050, "bloodmoon", 5452);
    this.Story.MapItemQuest(6051, "bloodmoon", [5453, 5454, 5455]);
    this.Story.MapItemQuest(6052, "bloodmoon", 5456, 2);
    this.Story.KillQuest(6053, "bloodmoon", "Spooky Fur");
    this.Story.MapItemQuest(6054, "bloodmoon", 5457);
    if (!this.Story.QuestProgression(6055)) {
      Core.EnsureAccept(6055);
      Core.HuntMonster("bloodmoon", "Frankentacles", "Franken-beasts Slain", 8);
      Core.EnsureComplete(6055);
    }
    this.Story.MapItemQuest(6056, "bloodmoon", 5458);
    this.Story.KillQuest(6057, "bloodmoon", "Black Unicorn");
    this.Story.KillQuest(6058, "bloodmoon", "Bubble");
  }
  Maxius() {
    if (Core.isCompletedBefore(6067)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6063, "maxius", "Ghoul Minion");
    if (!this.Story.QuestProgression(6064)) {
      Core.EnsureAccept(6064);
      Core.HuntMonsterMapID("maxius", 6, "Count Maxius Defeated");
      Core.EnsureComplete(6064);
    }
    this.Story.KillQuest(6065, "maxius", "Vampire Minion");
    if (!this.Story.QuestProgression(6066)) {
      Core.EnsureAccept(6066);
      Core.HuntMonster("maxius", "Barnabus", "Barnabus Defeated");
      Core.EnsureComplete(6066);
    }
    if (!this.Story.QuestProgression(6067)) {
      Bot.Wait.ForCellChange("Cut5");
      Core.EnsureAccept(6067);
      Core.Jump("r6");
      Core.HuntMonsterMapID("maxius", 13, "Count Maxius Slain");
      Core.EnsureComplete(6067);
    }
  }
  CutSceneFixer(map, cell, pad) {
    if ((map === "maxius")) {
      while ((!Bot.ShouldStop() && (Bot.Player.Cell() === "Cut2"))) {
        Core.Sleep(2500);
        Core.Jump("r3");
        Core.Sleep(2500);
      }
      while ((!Bot.ShouldStop() && (Bot.Player.Cell() === "Cut3"))) {
        Core.Sleep(2500);
        Core.Jump("r5");
        Core.Sleep(2500);
      }
      while ((!Bot.ShouldStop() && (Bot.Player.Cell() === "Cut5"))) {
        Core.Sleep(2500);
        Core.Jump("r6");
        Core.Sleep(2500);
      }
    }
    (Bot.Events.CellChanged -= this.CutSceneFixer);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodMoon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
