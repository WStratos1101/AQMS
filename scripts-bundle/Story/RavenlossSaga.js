// Transpiled by AQMS Roslyn AST Transpiler from Story/RavenlossSaga.cs
if (typeof Include === "function") Include("CoreStory.js");

var RavenlossSaga = globalThis.RavenlossSaga = class RavenlossSaga {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    if (Core.isCompletedBefore(3460)) {
      return;
    }
    this.TwilightEdge();
    this.WeaverWar();
    this.Ravenloss();
  }
  TwilightEdge() {
    if (Core.isCompletedBefore(3428)) {
      return;
    }
    this.Story.MapItemQuest(3428, "TwilightEdge", 2577);
  }
  WeaverWar() {
    if (Core.isCompletedBefore(3439)) {
      return;
    }
    this.TwilightEdge();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(3429)) {
      Core.EnsureAccept(3429);
      Core.GetMapItem(2578, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "s1", "Spawn", "Weaver Queen\u0027s Hound", "Weaver Hounds Slain", 6);
      Core.EnsureComplete(3429);
    }
    if (!this.Story.QuestProgression(3430)) {
      Core.EnsureAccept(3430);
      Core.GetMapItem(2579, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "f1", "Spawn", "ChaosWeaver Mage", "Spider Slain", 6);
      Core.EnsureComplete(3430);
    }
    if (!this.Story.QuestProgression(3431)) {
      Core.EnsureAccept(3431);
      Core.GetMapItem(2580, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "d1", "Spawn", "Dread Arysa", "Arysa Slain", 6);
      Core.EnsureComplete(3431);
    }
    if (!this.Story.QuestProgression(3432)) {
      Core.EnsureAccept(3432);
      Core.GetMapItem(2581, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "do1", "Spawn", "Weaver Queen\u0027s Hound", "Weaver Hound Slain", 6);
      Core.EnsureComplete(3432);
    }
    if (!this.Story.QuestProgression(3433)) {
      Core.EnsureAccept(3433);
      Core.GetMapItem(2582, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "fr1", "Spawn", "ChaosWeaver Mage", "Weaver Slain", 6);
      Core.EnsureComplete(3433);
    }
    if (!this.Story.QuestProgression(3434)) {
      Core.EnsureAccept(3434);
      Core.GetMapItem(2583, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "n1", "Spawn", "Evolved Dreadspider", "Spider Slain", 6);
      Core.EnsureComplete(3434);
    }
    if (!this.Story.QuestProgression(3435)) {
      Core.EnsureAccept(3435);
      Core.GetMapItem(2584, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "b1", "Spawn", "Dread Arysa", "Arysa Slain", 6);
      Core.EnsureComplete(3435);
    }
    if (!this.Story.QuestProgression(3436)) {
      Core.EnsureAccept(3436);
      Core.GetMapItem(2585, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "g1", "Spawn", "ChaosWeaver Mage", "Weaver Slain", 6);
      Core.EnsureComplete(3436);
    }
    if (!this.Story.QuestProgression(3437)) {
      Core.EnsureAccept(3437);
      Core.GetMapItem(2586, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "sl1", "Spawn", "ChaosWeaver Mage", "Weaver Slain", 6);
      Core.EnsureComplete(3437);
    }
    if (!this.Story.QuestProgression(3438)) {
      Core.EnsureAccept(3438);
      Core.GetMapItem(2587, 1, "WeaverWar");
      Core.KillMonster("WeaverWar", "ba1", "Spawn", "Evolved Dreadspider", "Spider Slain", 6);
      Core.EnsureComplete(3438);
    }
    this.Story.KillQuest(3439, "TwilightEdge", "ChaosWeaver Warrior");
  }
  Ravenloss() {
    if (Core.isCompletedBefore(3460)) {
      return;
    }
    this.WeaverWar();
    this.Story.PreLoad(this);
    this.Story.KillQuest(3450, "RavenLoss", "ChaosWeaver Magi");
    this.Story.KillQuest(3451, "RavenLoss", "ChaosWeaver Knight");
    this.Story.MapItemQuest(3452, "RavenLoss", 2594);
    this.Story.KillQuest(3453, "RavenLoss", "Weaver Queen\u0027s Hound");
    this.Story.KillQuest(3454, "RavenLoss", "ChaosWeaver Knight");
    this.Story.KillQuest(3455, "RavenLoss", "ChaosWeaver Knight");
    this.Story.KillQuest(3456, "RavenLoss", "ChaosWeaver Magi");
    this.Story.KillQuest(3457, "RavenLoss", "ChaosWeaver Magi");
    this.Story.MapItemQuest(3458, "RavenLoss", 2595);
    this.Story.KillQuest(3459, "RavenLoss", "Evolved Dreadspider");
    this.Story.KillQuest(3460, "ChaosWeb", "ChaosWeaver Cleric");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RavenlossSaga();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
