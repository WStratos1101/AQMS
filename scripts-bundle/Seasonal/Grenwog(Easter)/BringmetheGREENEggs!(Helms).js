// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/BringmetheGREENEggs!(Helms).cs

var GreenEggs = globalThis.GreenEggs = class GreenEggs {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGreenEggs();
    Core.SetOptions(false);
  }
  GetGreenEggs() {
    let RewardOptions = Core.EnsureLoad(5785).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      (RewardsList.push(Item.Name));
    }
    let Rewards = Array.from(RewardsList || []);
    Core.AddDrop(Rewards);
    if (Core.CheckInventory(Rewards)) {
      Core.Logger("You already own these items, Stopping Bot.");
      return;
    }
    while ((!Bot.ShouldStop() && (!Core.CheckInventory(Rewards)))) {
      Core.EnsureAccept(5785);
      Core.HuntMonster("GreenGuardWest", "Green Chick", "Green Chick");
      Core.GetMapItem(5223, 4, "GreenGuardWest");
      Core.EnsureCompleteChoose(5785);
      Bot.Wait.ForPickup("*");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GreenEggs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
