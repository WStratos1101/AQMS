// Transpiled by AQMS Roslyn AST Transpiler from Story/Concert[MEM].cs
if (typeof Include === "function") Include("CoreStory.js");

var Concert = globalThis.Concert = class Concert {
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
    if (!Core.IsMember) {
      Core.Logger("Concert Event Is Member Only. Skipping this Script");
      return;
    }
    this.Story.PreLoad(this);
    this.Vertigo();
    this.Darkness();
    this.Feardeath();
  }
  Vertigo() {
    if (Core.isCompletedBefore(1024)) {
      return;
    }
    this.Story.MapItemQuest(1020, "vertigo", 390);
    if (!this.Story.QuestProgression(1021)) {
      Core.EnsureAccept(1021);
      Core.HuntMonster("vertigo", "Fear Muncher", "Fear Muncher Teeth", 6);
      Core.HuntMonster("vertigo", "Banished Banshee", "Banshee Wail", 4);
      Core.EnsureComplete(1021);
    }
    if (!this.Story.QuestProgression(1022)) {
      Core.EnsureAccept(1022);
      Core.HuntMonster("vertigo", "Cloaked Fiend", "Elevated Fiend", 5);
      Core.HuntMonster("vertigo", "Banished Banshee", "Elevated Banshee", 5);
      Core.EnsureComplete(1022);
    }
    if (!this.Story.QuestProgression(1023)) {
      Core.EnsureAccept(1023);
      Core.HuntMonster("vertigo", "Cloaked Fiend", "Re-adjusted Fiend", 3);
      Core.HuntMonster("vertigo", "Abandoned Dolly", "Re-adjusted Dolly", 5);
      Core.EnsureComplete(1023);
    }
    this.Story.KillQuest(1024, "vertigo", "Vertigo");
  }
  Darkness() {
    if (Core.isCompletedBefore(1029)) {
      return;
    }
    if (!this.Story.QuestProgression(1025)) {
      Core.EnsureAccept(1025);
      Core.HuntMonster("darkness", "Fear Muncher", "Beam of Sunlight", 4);
      Core.HuntMonster("darkness", "Banished Banshee", "Beam of Sunshine", 5);
      Core.EnsureComplete(1025);
    }
    this.Story.KillQuest(1026, "darkness", "Cloaked Fiend");
    if (!this.Story.QuestProgression(1027)) {
      Core.EnsureAccept(1027);
      Core.HuntMonster("darkness", "Banished Banshee", "Force-d Light", 6);
      Core.HuntMonster("darkness", "Abandoned Dolly", "Force-d Beam", 5);
      Core.EnsureComplete(1027);
    }
    this.Story.MapItemQuest(1028, "darkness", 392, 10);
    this.Story.KillQuest(1029, "darkness", "Nyctox");
  }
  Feardeath() {
    if (Core.isCompletedBefore(1035)) {
      return;
    }
    this.Story.MapItemQuest(1030, "feardeath", 391);
    this.Story.KillQuest(1031, "feardeath", "Abandoned Dolly");
    this.Story.KillQuest(1032, "feardeath", "Fear Muncher");
    if (!this.Story.QuestProgression(1033)) {
      Core.EnsureAccept(1033);
      Core.HuntMonster("feardeath", "Fear Muncher", "Muncher Terrified", 2);
      Core.HuntMonster("feardeath", "Abandoned Dolly", "Dolly Terrified", 3);
      Core.HuntMonster("feardeath", "Banished Banshee", "Banshee Terrified", 3);
      Core.HuntMonster("feardeath", "Cloaked Fiend", "Fiend Terrified", 2);
      Core.EnsureComplete(1033);
    }
    this.Story.KillQuest(1034, "feardeath", "Thanotops");
    this.Story.KillQuest(1035, "fear", "Fear");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Concert();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
