// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/Zoda.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");

var Zoda = globalThis.Zoda = class Zoda {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(8651) || !Core.isSeasonalMapActive("zorbaspalace"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8644, "dwarfhold", "Glow Worm");
    this.Story.KillQuest(8645, "firestorm", "Living Fire");
    this.Story.KillQuest(8646, "thespan", "Training Globe");
    if (!this.Story.QuestProgression(8647)) {
      this.AssembledSword();
    }
    if (((!Core.isCompletedBefore(8648) && !Core.isCompletedBefore(8649)) && !Core.isCompletedBefore(8650))) {
      this.AssembledSword();
      if ((this.Farm.FactionRank("Good") === 10)) {
        Core.AddDrop("Goregold Resisted");
        this.Story.KillQuest(8648, "greed", "Goregold");
      } else {
        if ((this.Farm.FactionRank("Evil") === 10)) {
          Core.AddDrop("Fifth Sepulchure Defeated");
          this.Story.KillQuest(8649, "murdermoon", "Fifth Sepulchure");
        } else {
          this.Farm.ChaosREP();
          Core.AddDrop("Ledgermayne Defeated");
          this.Story.KillQuest(8650, "ledgermayne", "Ledgermayne");
        }
      }
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8651, "zorbaspit", "ZorBLATT");
  }
  AssembledSword() {
    if (Core.CheckInventory("Assembled Sword")) {
      return;
    }
    Core.AddDrop("Assembled Sword");
    Core.EnsureAccept(8647);
    if (!Core.CheckInventory(["Wired Innards", "Sword Billet"])) {
      Core.EnsureAccept(8646);
      Core.HuntMonster("thespan", "Training Globe", "Spare Wires", 10);
      Core.EnsureComplete(8646);
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("zorbaspalace", "Zorba the Bakk");
    Core.EnsureComplete(8647);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Zoda();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
