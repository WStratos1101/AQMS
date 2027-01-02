// Transpiled by AQMS Roslyn AST Transpiler from Story/DreamPalace.cs
if (typeof Include === "function") Include("CoreStory.js");

var DreamPalace = globalThis.DreamPalace = class DreamPalace {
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
    if (Core.isCompletedBefore(7874)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7869)) {
      Core.EnsureAccept(7869);
      Core.HuntMonster("dreampalace", "Flaming Harpy", "Monster Slain", 6);
      Core.HuntMonster("dreampalace", "Golmoth", "Potent Ruby", 1);
      Core.EnsureComplete(7869);
    }
    if (!this.Story.QuestProgression(7870)) {
      Core.EnsureAccept(7870);
      Core.HuntMonster("dreampalace", "Zelkur", "Mystic Sapphire", 1);
      Core.HuntMonster("dreampalace", "Lotus Spider", "Monster Slain", 6);
      Core.EnsureComplete(7870);
    }
    if (!this.Story.QuestProgression(7871)) {
      Core.EnsureAccept(7871);
      Core.HuntMonster("dreampalace", "Palace Hound", "Monster Slain", 6);
      Core.HuntMonster("dreampalace", "Gazeroth", "Living Emerald", 1);
      Core.EnsureComplete(7871);
    }
    if (!this.Story.QuestProgression(7872)) {
      Core.EnsureAccept(7872);
      Core.HuntMonster("dreampalace", "Zal", "Ethereal Diamond", 1);
      Core.HuntMonster("dreampalace", "Ethereal Harpy", "Monster Slain", 6);
      Core.EnsureComplete(7872);
    }
    this.Story.MapItemQuest(7873, "dreampalace", 7944);
    if (!this.Story.QuestProgression(7874)) {
      Core.EnsureAccept(7874);
      Core.HuntMonster("dreampalace", "Guardian Hound", "Monster Slain", 6);
      Core.HuntMonster("dreampalace", "Zahad", "Zahad\u0027s Golden Orb", 1);
      Core.EnsureComplete(7874);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DreamPalace();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
