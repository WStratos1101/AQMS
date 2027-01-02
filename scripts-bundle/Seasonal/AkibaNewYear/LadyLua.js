// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/LadyLua.cs
if (typeof Include === "function") Include("CoreStory.js");

var LadyLua = globalThis.LadyLua = class LadyLua {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(8505) || !Core.isSeasonalMapActive("akibacny"))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8498)) {
      Core.EnsureAccept(8498);
      Core.HuntMonster("ravenloss", "Evolved Dreadspider", "High-Quality Silk", 10);
      Core.HuntMonster("ravenloss", "ChaosWeaver Magi", "Orange and Black Dye", 6);
      Core.HuntMonster("ravenloss", "Underbeast", "Blue and White Dye", 6);
      Core.EnsureComplete(8498);
    }
    this.Story.KillQuest(8499, "akibacny", ["Bamboo Treeant", "Lingzhi", "Xingzhi"]);
    if (!this.Story.QuestProgression(8500)) {
      Core.EnsureAccept(8500);
      Core.HuntMonster("mobius", "Chaos Sp-Eye", "Chaos Eyeball", 5, false);
      Core.HuntMonster("ebonslate", "Sp-Eye", "Evil Eyeball", 5, false);
      Core.HuntMonster("deathgazer", "Deathgazer", "Deadly Eyeball", 2, false);
      Core.HuntMonster("battlewedding", "Jimmy the Eye Heart", "Heartbreaking Eyeball", false);
      Core.EnsureComplete(8500);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8501, "akibacny", ["Lu Niu", "Honorable Boar", "Hinezumi"]);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(8502)) {
      Core.EnsureAccept(8502);
      Core.HuntMonster("creatures", "White Tiger", "Bright as a White Tiger", 4, false);
      Core.HuntMonster("phoenixrise", "Cinderclaw", "Superior to Cinderclaw", 2, false);
      Core.HuntMonster("fireplanewar", "ShadowClaw", "Overshadowed Shadowclaw", false);
      Core.HuntMonster("phoenixrise", "Firestorm Tiger", "Blazed Through Underlings", 12, false);
      Core.EnsureComplete(8502);
    }
    if (!this.Story.QuestProgression(8503)) {
      Core.EnsureAccept(8503);
      Core.HuntMonster("shadowfortress", "6th Head of Orochi", "Sixth Head Slaughtered", 1);
      Core.HuntMonster("shadowfortress", "1st Head of Orochi", "First Head Finished", 1);
      Core.HuntMonster("shadowfortress", "2nd Head of Orochi", "Second Head Smashed", 1);
      Core.HuntMonster("shadowfortress", "3rd Head of Orochi", "Third Head Thrashed", 1);
      Core.HuntMonster("shadowfortress", "4th Head of Orochi", "Fourth Head Flattened", 1);
      Core.HuntMonster("shadowfortress", "5th Head of Orochi", "Fifth Head Floored", 1);
      Core.EnsureComplete(8503);
    }
    this.Story.KillQuest(8504, "akibacny", ["Fiery Lantern", "Lin Kuei"]);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8505, "akibacny", "Umitora");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LadyLua();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
