// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/BringmetheBLUEEggs!(Weapons).cs

var BlueEggs = globalThis.BlueEggs = class BlueEggs {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBlueEggs();
    Core.SetOptions(false);
  }
  GetBlueEggs() {
    let RewardOptions = Core.EnsureLoad(5786).Rewards;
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
      Core.EnsureAccept(5786);
      Core.HuntMonster("EarthStorm", "Blue Chick", "Blue Chick");
      Core.GetMapItem(5224, 6, "EarthStorm");
      Core.EnsureCompleteChoose(5786);
      Bot.Wait.ForPickup("*");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlueEggs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
