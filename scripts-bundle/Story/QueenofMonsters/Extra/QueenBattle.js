// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/QueenBattle.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/OrbHunt.js");

var QueenBattle = globalThis.QueenBattle = class QueenBattle {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get OrbHunt() { return __singleton("OrbHunt"); }
  set OrbHunt(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    this.OrbHunt.OrbHuntSaga();
    if (Core.isCompletedBefore(8361)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8350, "queenbattle", "Chaorruption");
    this.Story.KillQuest(8351, "queenbattle", "Chaos Ghost");
    this.Story.KillQuest(8352, "queenbattle", "Chaos Sp-eye");
    if (!this.Story.QuestProgression(8353)) {
      Core.EnsureAccept(8353);
      Core.GetMapItem(9204, 1, "queenbattle");
      Core.HuntMonster("queenbattle", "Chaos Ghost", "Weak Chaotic Energy", 12);
      Core.EnsureComplete(8353);
    }
    if (!this.Story.QuestProgression(8354)) {
      Core.EnsureAccept(8354);
      Core.HuntMonster("queenbattle", "Extriki Shade", "Extriki Shade Banished", false);
      Core.HuntMonster("queenbattle", "Kolyaban Shade", "Kolyaban Shade Banished", false);
      Core.HuntMonster("queenbattle", "Horothotep Shade", "Horothotep Shade Banished", false);
      Core.HuntMonster("queenbattle", "Sa-Laatan Shade", "Sa-Laatan Shade Banished", false);
      Core.HuntMonster(`queenbattle`, "Grou\u0027luu Shade", "Grou\u0027luu Shade Banished", false);
      Core.EnsureComplete(8354);
    }
    this.Story.KillQuest(8355, "queenbattle", "Chaos Dracolich");
    this.Story.KillQuest(8356, "queenbattle", "Chaos General");
    if (!this.Story.QuestProgression(8357)) {
      Core.EnsureAccept(8357);
      Core.HuntMonster("queenbattle", "Chaos General", "Potent Chaotic Energy", 12, false);
      this.Story.MapItemQuest(8357, "queenbattle", 9205);
    }
    this.Story.KillQuest(8358, "queenbattle", "Chaotic Guilt");
    this.Story.KillQuest(8359, "queenbattle", "Chaos Giant");
    if (!this.Story.QuestProgression(8360)) {
      Core.EnsureAccept(8360);
      Core.HuntMonster("queenbattle", "Proto Chaos Champion", "Proto Chaos Champion Defeated", false);
      Core.EnsureComplete(8360);
    }
    if (!this.Story.QuestProgression(8361)) {
      Core.EnsureAccept(8361);
      Core.HuntMonster("queenbattle", "Queen of Monsters", "Queen of Monsters Sealed", false);
      Core.EnsureComplete(8361);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new QueenBattle();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
