// Transpiled by AQMS Roslyn AST Transpiler from Story/WillowCreek.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var WillowCreek = globalThis.WillowCreek = class WillowCreek {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(27)) {
      Core.EnsureAccept(27);
      Core.HuntMonster("forest", "Zardman Grunt", "Hideous Zard Tail", 5);
      Core.HuntMonster("forest", "Boss Zardman", "Chieftain\u0027s Head", 1);
      Core.EnsureComplete(27);
    }
    if (!this.Story.QuestProgression(59)) {
      Core.EnsureAccept(59);
      Core.HuntMonster("willowcreek", "Mosquito", "Mosquito Wing", 5);
      Core.HuntMonster("willowcreek", "Frogdrake", "Frogdrake\u0027s Feet", 5);
      Core.EnsureComplete(59);
    }
    this.Story.KillQuest(22, "willowcreek", "Frogzard");
    this.Story.KillQuest(24, "willowcreek", "Spider");
    this.Story.KillQuest(58, "willowcreek", "Speyeder");
    this.Story.KillQuest(23, "willowcreek", "Snail");
    this.Story.MapItemQuest(1219, "willowcreek", 14);
    this.Story.MapItemQuest(1599, "willowcreek", 15);
    this.Story.MapItemQuest(26, "willowcreek", 16);
    this.Story.KillQuest(25, "willowcreek", "Werewolf");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WillowCreek();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
