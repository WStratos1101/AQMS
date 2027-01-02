// Transpiled by AQMS Roslyn AST Transpiler from Story/LostVilla.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Banished.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");

var LostVilla = globalThis.LostVilla = class LostVilla {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Ban() { return __singleton("Banished"); }
  set Ban(_v) {}
  get CoreQOM() { return __singleton("CoreQOM"); }
  set CoreQOM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(9570)) {
      return;
    }
    this.CoreQOM.TheBook();
    this.Ban.HimisQuests();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9561)) {
      Core.EnsureAccept(9561);
      Core.GetMapItems([[12649, 1], [12650, 1]], "lostvilla");
      Core.HuntMonster("lostvilla", "Eldritch Parasite", "Parasite Exterminated", 8);
      Core.EnsureComplete(9561);
    }
    this.Story.KillQuest(9562, "lostvilla", "Gorewyrm");
    if (!this.Story.QuestProgression(9563)) {
      Core.EnsureAccept(9563);
      Core.GetMapItem(12651, 1, "lostvilla");
      Core.HuntMonster("lostvilla", "Eldritch Parasite", "Armory Guards Eradicated", 8);
      Core.EnsureComplete(9563);
    }
    if (!this.Story.QuestProgression(9564)) {
      Core.EnsureAccept(9564);
      Core.GetMapItem(12652, 3, "lostvilla");
      Core.HuntMonster("lostvilla", "Diabolical Hoard", "Hoard\u0027s Treasures", 10);
      Core.EnsureComplete(9564);
    }
    if (!this.Story.QuestProgression(9565)) {
      Core.EnsureAccept(9565);
      Core.HuntMonster("lostvilla", "Gorewyrm", "Gorewyrm Gored", 4);
      Core.HuntMonster("lostvilla", "Eldritch Parasite", "Parasite Exoskeleton", 6);
      Core.EnsureComplete(9565);
    }
    if (!this.Story.QuestProgression(9566)) {
      Core.EnsureAccept(9566);
      Core.GetMapItem(12653, 1, "lostvilla");
      Core.HuntMonster("lostvilla", "Diabolical Hoard", "Mimic\u0027s Coin", 8);
      Core.EnsureComplete(9566);
    }
    if (!this.Story.QuestProgression(9567)) {
      Core.EnsureAccept(9567);
      Core.GetMapItem(12654, 1, "lostvilla");
      Core.HuntMonster("noxustower", "Lightguard Caster", "Necrotic Tome", 1);
      Core.EnsureComplete(9567);
    }
    this.Story.KillQuest(9568, "lostvilla", "Mutilated Atrocity");
    this.Story.KillQuest(9569, "lostvilla", "Eldritch Parasite");
    this.Story.KillQuest(9570, "lostvilla", "Covetous Disgrace");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LostVilla();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
