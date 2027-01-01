// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/DeadlySeas/Isthmiacastle.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DeadlySeas/Deadlyseas.js");

var Isthmiacastle = globalThis.Isthmiacastle = class Isthmiacastle {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Prerequisite() { return __singleton("Deadlyseas"); }
  set Prerequisite(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(10878)) {
      return;
    }
    this.Prerequisite.Storyline();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Isthmian Eel", "Isthmian Guard", "Mersoul", "Reaper of the Sea", "Reaper Shark"];
    this.Story.MapItemQuest(10869, "isthmiacastle", 16208);
    this.Story.KillQuest(10870, "isthmiacastle", UseableMonsters[1]);
    if (!this.Story.QuestProgression(10871)) {
      Core.EnsureAccept(10871);
      Core.GetMapItem(16209, 1, "isthmiacastle");
      Core.HuntMonster("isthmiacastle", "Isthmian Eel", "Eel Stomach Stone", 6);
      Core.EnsureComplete(10871);
    }
    this.Story.KillQuest(10872, "isthmiacastle", [UseableMonsters[1], UseableMonsters[0]]);
    if (!this.Story.QuestProgression(10873)) {
      Core.EnsureAccept(10873);
      Core.GetMapItem(16210, 1, "isthmiacastle");
      Core.HuntMonster("isthmiacastle", "Reaper Shark", "Shark Scythe", 12);
      Core.EnsureComplete(10873);
    }
    this.Story.MapItemQuest(10874, "isthmiacastle", 16211);
    this.Story.MapItemQuest(10874, "isthmiacastle", 16214, 10);
    if (!this.Story.QuestProgression(10875)) {
      Core.EnsureAccept(10875);
      Core.GetMapItem(16212, 1, "isthmiacastle");
      Core.HuntMonster("isthmiacastle", "Isthmian Eel", "Guard\u0027s Sand Dollar", 2);
      Core.EnsureComplete(10875);
    }
    this.Story.MapItemQuest(10876, "isthmiacastle", 16213);
    this.Story.KillQuest(10877, "isthmiacastle", UseableMonsters[2]);
    this.Story.KillQuest(10878, "isthmiacastle", UseableMonsters[3]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Isthmiacastle();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
