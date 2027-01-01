// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/SunkenCity.cs
if (typeof Include === "function") Include("CoreStory.js");

var SunkenCity = globalThis.SunkenCity = class SunkenCity {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.SagaName();
    Core.SetOptions(false);
  }
  SagaName() {
    if ((Core.isCompletedBefore(10276) || !Core.isSeasonalMapActive("sunkencity"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Necro Adipocere", "Merdrathoolian", "Nereid Princess"];
    if (!this.Story.QuestProgression(10274)) {
      Core.HuntMonsterQuest(10274, ["sunkencity", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10275)) {
      Core.HuntMonsterQuest(10275, ["sunkencity", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10276)) {
      Core.HuntMonsterQuest(10276, ["sunkencity", UseableMonsters[2], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SunkenCity();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
