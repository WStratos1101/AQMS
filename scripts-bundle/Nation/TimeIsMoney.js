// Transpiled by AQMS Roslyn AST Transpiler from Nation/TimeIsMoney.cs
if (typeof Include === "function") Include("CoreFarms.js");

var TimeIsMoney = globalThis.TimeIsMoney = class TimeIsMoney {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FarmingQuest();
    Core.SetOptions(false);
  }
  FarmingQuest() {
    let Rewards = (Array.from((Core.EnsureLoad(6185).Rewards || []).map((i => i.Name)) || []));
    Core.AddDrop(Rewards);
    if (!Core.CheckInventory(42581)) {
      Core.Logger("You Don\u0027t Have \u0022Bounty Hunter Blade Pet\u0022. Pet is required for doing the quests.");
      return;
    }
    for (let i = 0; (i < Rewards.length); i++) {
      if (Bot.Inventory.IsMaxStack(Rewards[i])) {
        Core.Logger(`${Rewards[i]} is max stack Checking next item in the "Time is Money" Quest's Rewards`);
      } else {
        while (!Bot.Inventory.IsMaxStack(Rewards[i])) {
          Core.EnsureAccept(6185);
          Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
          Core.HuntMonster("Mobius", "Slugfit", "Slugfit Horn", 5);
          Core.HuntMonster("Mobius", "Fire Imp", "Imp Flame", 3);
          Core.HuntMonster("bamboo", "Tanuki", "Tanuki Ears", 3);
          Core.KillMonster("greenguardwest", "West12", "Up", "Big Bad Boar", "Wereboar Tusk", 2);
          Core.HuntMonster("junkyard", "Onibaba", "Onibaba Nails", 5);
          Core.EnsureComplete(6185);
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TimeIsMoney();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
