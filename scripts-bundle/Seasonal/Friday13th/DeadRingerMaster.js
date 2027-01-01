// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/DeadRingerMaster.cs

var DeadRingerMaster = globalThis.DeadRingerMaster = class DeadRingerMaster {
  constructor() {
    this.OptionsStorage = "DeadRingerMaster";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    try {
      this.FarmRewards();
    } finally {
      Core.SetOptions(false);
    }
  }
  FarmRewards() {
    if (!Core.isSeasonalMapActive("darkcarnival")) {
      return;
    }
    let infiniteFarm = (((__c => __c == null ? null : __c.Get("InfiniteFarm"))(Bot.Config)) === true);
    let rewardIds = Array.from((Core.EnsureLoad(4104).Rewards || []).map((reward => reward.ID)) || []);
    Bot.Drops.Add(rewardIds);
    while ((!Bot.ShouldStop() && ((!infiniteFarm || !Core.CheckInventory(rewardIds, false))))) {
      Core.EnsureAccept(4104);
      Core.HuntMonster("underrealm", "Death", "Dante\u0027s Divine Tragedy");
      Core.EnsureComplete(4104);
      Bot.Wait.ForPickup("*");
      if (!infiniteFarm) {
        break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeadRingerMaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
