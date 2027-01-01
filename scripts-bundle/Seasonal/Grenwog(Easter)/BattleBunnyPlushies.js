// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/BattleBunnyPlushies.cs

var BattleBunnyPlushies = globalThis.BattleBunnyPlushies = class BattleBunnyPlushies {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBBP();
    Core.SetOptions(false);
  }
  GetBBP() {
    if ((Core.CheckInventory(Core.QuestRewards(10202)) || !Core.isSeasonalMapActive("grenwog"))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(10202));
    Core.EnsureAccept(10202);
    Core.GetMapItem(14388, "swordhavenbridge");
    Core.GetMapItem(14389, "deathgazer");
    Core.GetMapItem(14390, "somnia");
    Core.GetMapItem(14391, "siegefortress");
    Core.EnsureComplete(10202);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BattleBunnyPlushies();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
