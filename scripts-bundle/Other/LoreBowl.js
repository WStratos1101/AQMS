// Transpiled by AQMS Roslyn AST Transpiler from Other/LoreBowl.cs
if (typeof Include === "function") Include("CoreFarms.js");

var LoreBowl = globalThis.LoreBowl = class LoreBowl {
  constructor() {
    this.LoreBowlItems = ["Broncolich Pennant", "Chaos Pennant", "Cheer Lover", "Cheer Lover\u0027s Hair", "Cheer Lover\u0027s Locks", "Chieftains Pennant", "Corsairs Pennant", "Crows Pennant", "CyberHounds Pennant", "Diabolical Pennant", "Evil Pennant", "Good Pennant", "Harpies Pennant", "Hollowborn Pennant", "Hoofs Pennant", "Horcs Pennant", "Legion Pennant", "Loyalists Pennant", "Mammoths Pennant", "Miner Pennant", "Nation Pennant", "Saints Pennant", "Satyrs Pennant", "Tigers Pennant", "Void Nation Cheerleader"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Drops();
    Core.SetOptions(false);
  }
  Drops() {
    if ((!Core.isSeasonalMapActive("punt") || Core.CheckInventory(this.LoreBowlItems, false))) {
      return;
    }
    Bot.Drops.Add(this.LoreBowlItems);
    Core.EquipClass(ClassType.Solo);
    for (const item of __iter(this.LoreBowlItems)) {
      Core.FarmingLogger(item, 1);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item, false))) {
        Core.KillMonster("punt", "Enter", "Spawn", "Undead Defender", item, false, false);
      }
      Core.ToBank(this.LoreBowlItems);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LoreBowl();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
