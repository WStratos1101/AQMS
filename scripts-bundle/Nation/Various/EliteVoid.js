// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/EliteVoid.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Nation/CitadelRuins.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var EliteVoid = globalThis.EliteVoid = class EliteVoid {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get CitadelRuins() { return __singleton("CitadelRuins"); }
  set CitadelRuins(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let EliteVoidSet = ["Elite Void", "Elite Void Horns", "Elite Void Plume", "Elite Void Cape", "Elite Void Spiked Cape", "Elite Void Sword", "Elite Void Broadsword", "Elite Void Sword Pet"];
    let ChooseRewardQuest = ["Elite Void", "Elite Void Horns", "Elite Void Plume", "Elite Void Cape", "Elite Void Spiked Cape"];
    if (Core.CheckInventory(EliteVoidSet, false)) {
      return;
    }
    let count = 0;
    Core.CheckSpaces(count, EliteVoidSet);
    Core.AddDrop(EliteVoidSet);
    this.CitadelRuins.CasparillasQuests();
    for (let i = 0; (i < ChooseRewardQuest.length); i++) {
      if (!Core.CheckInventory(ChooseRewardQuest[i])) {
        Core.Logger(`Getting "${ChooseRewardQuest[i]}"`);
        Core.EnsureAccept(6679);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("lair", "Red Dragon", "Limited Time Drop");
        Core.EnsureCompleteChoose(6679, [ChooseRewardQuest[i]]);
      }
    }
    if (!Core.CheckInventory("Elite Void Sword")) {
      Core.Logger(`Getting "Elite Void Sword"`);
      while ((Bot.ShouldStop() && !Core.CheckInventory("Elite Void Sword"))) {
        Core.EnsureAccept(6680);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("ledgermayne", "ledgermayne", "Concentrated Mana Extracted", 2);
        Core.EnsureComplete(6680);
      }
    }
    if (!Core.CheckInventory("Elite Void Broadsword")) {
      Core.Logger(`Getting "Elite Void Broadsword"`);
      while ((Bot.ShouldStop() && !Core.CheckInventory("Elite Void Broadsword"))) {
        Core.EnsureAccept(6681);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("palace", "Invisible", "\u2026Something? Slain", 5);
        Core.EnsureComplete(6681);
      }
    }
    if (!Core.CheckInventory("Elite Void Sword Pet")) {
      Core.Logger(`Getting "Elite Void Sword Pet"`);
      while ((Bot.ShouldStop() && !Core.CheckInventory("Elite Void Sword Pet"))) {
        Core.EnsureAccept(6682);
        Core.KillArchFiendDragonLord("Twisted Armor Piece", 3);
        Core.EnsureComplete(6682);
      }
    }
    Core.ToBank(EliteVoidSet);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EliteVoid();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
