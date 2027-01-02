// Transpiled by AQMS Roslyn AST Transpiler from Other/ElementalDragonSlayer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");

var ElementalDragonSlayer = globalThis.ElementalDragonSlayer = class ElementalDragonSlayer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let Rewards = Array.from((Core.EnsureLoad(6171).Rewards || []).map((x => x.Name)) || []);
    Rewards.Remove("Mysterious Egg");
    let SetItems = Array.from(Rewards || []);
    Bot.Drops.Add(SetItems);
    if (Core.CheckInventory(SetItems, false)) {
      return;
    }
    for (let i = 0; (i < SetItems.length); i++) {
      if (!Core.CheckInventory(SetItems[i], false)) {
        Core.Logger(`Farming "${SetItems[i]}"`);
        Core.EnsureAccept(6171);
        Core.KillMonster("pride", "r13", "Left", "Valsarian", "Key of Pride", false);
        Core.KillMonster("gluttony", "Enter2", "Top", "Deflated Glutus", "Key of Gluttony", false);
        Core.KillMonster("greed", "r16", "Left", "Goregold", "Key of Greed", false);
        if (!Core.CheckInventory("Key of Sloth")) {
          this.DD.HazMatSuit();
          Core.HuntMonster("sloth", "Phlegnn", "Key of Sloth", false);
        }
        Core.HuntMonster("lust", "Lascivia", "Key of Lust", false);
        Bot.Quests.UpdateQuest(6000);
        Core.HuntMonster("maloth", "Maloth", "Key of Envy", false);
        Core.HuntMonster("wrath", "Gorgorath", "Key of Wrath", false);
        Core.EnsureCompleteChoose(6171, [SetItems[i]]);
        Bot.Wait.ForPickup(SetItems[i]);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ElementalDragonSlayer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
