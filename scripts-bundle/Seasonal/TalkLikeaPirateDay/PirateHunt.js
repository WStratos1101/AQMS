// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/PirateHunt.cs
if (typeof Include === "function") Include("CoreStory.js");

var PirateHuntStory = globalThis.PirateHuntStory = class PirateHuntStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.PirateHuntSaga();
    Core.SetOptions(false);
  }
  PirateHuntSaga() {
    if (Core.isCompletedBefore(10399)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Belladonna\u0027s Flag", "Bourgeois\u0027 Flag", "Pirated Tech\u0027s Flag", "Merry Celeste\u0027s Flag", "Mercurius\u0027 Flag");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(10389, "piratehunt", "Belladonna Pirate");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(10390, "piratehunt", "Captain Bellamy");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(10391, "piratehunt", "Bourgeois Pirate");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(10392, "piratehunt", "Captain Verich");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(10393, "piratehunt", "Pirated Tech");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(10394, "piratehunt", "Captain Chamfer");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(10395, "piratehunt", "Merry Celeste Crew");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(10396, "piratehunt", "Captain Haines");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(10397, "piratehunt", "Mercurius Pirate");
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(10398)) {
      Core.EnsureAccept(10398);
      Core.HuntMonster("piratehunt", "Captain Mercurius", "Mercurius\u0027 Funny Hat", 1);
      Core.HuntMonster("piratehunt", "Dragonsworn Larunda", "Larunda\u0027s Counterfeit Amulet", 1);
      Core.EnsureComplete(10398);
    }
    this.Story.ChainQuest(10399);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PirateHuntStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
