// Transpiled by AQMS Roslyn AST Transpiler from Other/Concerts/BattleConcert2023.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Evil/ADK.js");
if (typeof Include === "function") Include("Evil/VordredsArmor.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");

var BattleConcertClassQuests = globalThis.BattleConcertClassQuests = class BattleConcertClassQuests {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get VA() { return __singleton("VordredArmor"); }
  set VA(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.BattleConcertQuests();
    Core.SetOptions(false);
  }
  BattleConcertQuests() {
    if (Core.isCompletedBefore(9327)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(9317, "skulldome", "Photoghoulpher");
    this.Story.KillQuest(9318, "skullhall", "Necroupie");
    this.Story.MapItemQuest(9319, "skullhall", [11948, 11949]);
    this.Story.MapItemQuest(9319, "skullhall", 11950, 6);
    this.Story.KillQuest(9320, "skullhall", "Armored Zombie");
    if (!this.Story.QuestProgression(9324)) {
      Core.EnsureAccept(9324);
      Core.HuntMonster("skullarena", "Photoghoulpher", "Broken Polaroid", 3);
      Core.HuntMonster("skullarena", "Necroupie", "Confiscated Ticket", 3);
      Core.EnsureComplete(9324);
    }
    this.Story.KillQuest(9322, "skullhall", "Photoghoulpher");
    this.Story.KillQuest(9323, "skullhall", "Necroupie");
    if (!this.Story.QuestProgression(9321)) {
      Core.EnsureAccept(9321);
      Core.HuntMonster("skullarena", "Laryn", "Laryn\u0027s Mic");
      Core.HuntMonster("skullarena", "Bellum", "Bellum\u0027s Tooth Pick");
      Core.EnsureComplete(9321);
    }
    if (!this.Story.QuestProgression(9325)) {
      Core.EnsureAccept(9325);
      Core.HuntMonster("skullarena", "Pit", "Pit\u0027s Moglinhide Guitar");
      Core.HuntMonster("skullarena", "Medullos", "Medullos\u0027 Bony Drumstick");
      Core.EnsureComplete(9325);
    }
    if (!this.Story.QuestProgression(9326)) {
      Core.EnsureAccept(9326);
      Core.HuntMonster("brainmeat", "Larythesia", "Laryn\u0027s Shiny Mic");
      Core.HuntMonster("brainmeat", "Belluthesia", "Bellum\u0027s Shiny Toothpick");
      Core.HuntMonster("brainmeat", "Pitesthesia", "Pit\u0027s Shiny Guitar");
      Core.HuntMonster("brainmeat", "Medullothesia", "Medullos\u0027 Shiny Drumstick");
      Core.EnsureComplete(9326);
    }
    Core.AddDrop("Bone Pick");
    this.Story.KillQuest(9327, "brainmeat", "Brain Matter");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BattleConcertClassQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
