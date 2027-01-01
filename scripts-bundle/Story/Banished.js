// Transpiled by AQMS Roslyn AST Transpiler from Story/Banished.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");

var Banished = globalThis.Banished = class Banished {
  constructor() {
    this.QuestDrops = ["Diabolical Tome Pet", "Diabolical Tome Cape"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get CoreQOM() { return __singleton("CoreQOM"); }
  set CoreQOM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.doall();
    Core.SetOptions(false);
  }
  doall() {
    this.Story.PreLoad(this);
    this.HikarisQuests();
    this.Knave1sQuests();
    this.HimisQuests();
  }
  HikarisQuests() {
    if (Core.isCompletedBefore(8464)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7875, "timevoid", "Unending Avatar");
    this.Story.KillQuest(7876, "twilightedge", "ChaosWeaver Warrior");
    this.Story.KillQuest(7877, "mudluk", "Tiger Leech");
    this.Story.KillQuest(7878, "deathsrealm", "Death Alive");
    this.Story.KillQuest(7879, "thevoid", "Void Dragon");
    if (!this.Story.QuestProgression(7880)) {
      Core.EnsureAccept(7880);
      Core.KillMonster("banished", "r14", "Left", "Desterrat Moya", "Infected Tentacle");
      Core.EnsureComplete(7880);
    }
    this.Story.KillQuest(8458, "transformation", "Eldritch Abomination");
    this.Story.KillQuest(8459, "blackhorn", "Bonefeeder Spider");
    this.Story.KillQuest(8460, "noxustower", "Lightguard Caster");
    this.Story.KillQuest(8461, "aozorahills", "Ghostly Hasu");
    if (!this.Story.QuestProgression(8462)) {
      Core.EnsureAccept(8462);
      this.Adv.BuyItem("alchemyacademy", 2114, "Vial of Antitoxins");
      Core.EnsureComplete(8462);
    }
    this.Story.KillQuest(8463, "ghostnexus", "Manifestation of Grief");
    this.Story.KillQuest(8464, "somnia", "Dream Larva");
  }
  Knave1sQuests() {
    if (Core.isCompletedBefore(2027)) {
      return;
    }
    this.Story.MapItemQuest(2022, "northlands", 979);
    if (!this.Story.QuestProgression(2023)) {
      Core.EnsureAccept(2023);
      Core.HuntMonster("northlands", "Chaos Gemrald", "Chaos Gemrald Cluster");
      Core.HuntMonster("northlands", "Chaos Gemrald", "Chaos Gemrald Shard", 5);
      Core.EnsureComplete(2023);
    }
    this.Story.MapItemQuest(2024, "banished", 980);
    if (!this.Story.QuestProgression(2025)) {
      Core.EnsureAccept(2025);
      Core.HuntMonster("banished", "Desterrat Cruor", "Drop of Life", 10);
      Core.HuntMonster("banished", "Desterrat Crux", "Breath of Life", 4);
      Core.EnsureComplete(2025);
    }
    this.Story.MapItemQuest(2026, "banished", 981, 7);
    this.Story.KillQuest(2027, "doomwood", "Doomwood Ectomancer");
    this.Story.KillQuest(2028, "banished", "Desterrat Moya");
  }
  HimisQuests() {
    if (Core.isCompletedBefore(9044)) {
      return;
    }
    this.HikarisQuests();
    this.CoreQOM.TheBook();
    this.Story.PreLoad(this);
    this.Story.KillQuest(9040, "brokenwoods", "Extrikiti");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9041, "deepforest", "Aberrant Horror");
    if (!this.Story.QuestProgression(9042)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAcceptmultiple([9042, 739]);
      Core.AddDrop("Racing Trophy");
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Racing Trophy", 20))) {
        Core.ChainComplete(746);
      }
      Core.HuntMonster("table", "Roach", "Gold Roach Antenna", 10);
      Core.EnsureComplete(739, 5420);
      Core.EnsureComplete(9042);
    }
    this.Story.KillQuest(9043, "thevoid", "Dark Djinn");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9044, "brokenwoods", "Eldritch Amalgamation");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Banished();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
