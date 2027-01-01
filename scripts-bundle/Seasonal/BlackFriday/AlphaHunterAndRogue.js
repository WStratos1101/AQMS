// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/AlphaHunterAndRogue.cs

var BlackFridayAlphaHunterRogue = globalThis.BlackFridayAlphaHunterRogue = class BlackFridayAlphaHunterRogue {
  constructor() {
    this.Options = [({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSets(Bot.Config.Get("toBank"));
    Core.SetOptions(false);
  }
  GetSets(toBank = true) {
    if (!Core.isSeasonalMapActive("blackfridaywar")) {
      Core.Logger("This bot is seasonal only.");
      return;
    }
    let AllRewards1 = Core.EnsureLoad(6104).Rewards;
    let AllRewards2 = Core.EnsureLoad(6105).Rewards;
    let AllRewards3 = Core.EnsureLoad(6106).Rewards;
    let AllRewards4 = Core.EnsureLoad(6107).Rewards;
    let AllRewardsArray = Array.from((AllRewards1.Concat(AllRewards2).Concat(AllRewards3).Concat(AllRewards4) || []).map((x => x.ID)) || []);
    if (Core.CheckInventory(AllRewardsArray, false)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop(AllRewardsArray);
    Core.RegisterQuests(Core.FromTo(6104, 6107));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(AllRewardsArray, false))) {
      Core.KillMonster("blackfridaywar", "r4", "Left", "*", false);
      if ((toBank && (Core.InventoryBagFreeSlots === 0))) {
        Core.ToBank(AllRewardsArray);
      }
    }
    Core.ToBank(AllRewardsArray);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlackFridayAlphaHunterRogue();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
