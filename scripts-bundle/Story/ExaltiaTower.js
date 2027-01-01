// Transpiled by AQMS Roslyn AST Transpiler from Story/ExaltiaTower.cs
if (typeof Include === "function") Include("CoreStory.js");

var ExaltiaTower = globalThis.ExaltiaTower = class ExaltiaTower {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(8151)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Exalted Node", "Exalted Forgemetal", "Exalted Relic Piece", "Exalted Artillery Shard");
    if (!this.Story.QuestProgression(8146)) {
      Core.EnsureAccept(8146);
      Core.HuntMonster("timeinn", "Ice Elemental", "Key Ice Essence", 3);
      Core.HuntMonster("timeinn", "Fire Elemental", "Key Fire Essence", 3);
      Core.EnsureComplete(8146);
    }
    this.Story.KillQuest(8147, "timeinn", "Ezrajal");
    if (!this.Story.QuestProgression(8148)) {
      Core.EnsureAccept(8148);
      Core.HuntMonster("timeinn", "Nature Elemental", "Key Nature Essence", 3);
      Core.HuntMonster("timeinn", "Wind Elemental", "Key Wind Essence", 3);
      Core.EnsureComplete(8148);
    }
    this.Story.KillQuest(8149, "timeinn", "The Warden");
    if (!this.Story.QuestProgression(8150)) {
      Core.EnsureAccept(8150);
      Core.HuntMonster("timeinn", "Energy Elemental", "Key Energy Essence", 3);
      Core.HuntMonster("timeinn", "Water Elemental", "Key Water Essence", 3);
      Core.EnsureComplete(8150);
    }
    this.Story.KillQuest(8151, "timeinn", "The Engineer");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ExaltiaTower();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
