// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/PurgatorioCharade.cs

var PurgatorioCharade = globalThis.PurgatorioCharade = class PurgatorioCharade {
  constructor() {
    this.OptionsStorage = "PurgatorioCharade";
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
    let rewardIds = Array.from((Core.EnsureLoad(4103).Rewards || []).map((reward => reward.ID)) || []);
    Bot.Drops.Add(rewardIds);
    while ((!Bot.ShouldStop() && ((!infiniteFarm || !Core.CheckInventory(rewardIds, false))))) {
      Core.EnsureAccept(4103);
      Core.HuntMonster("fotia", "Amia the Cult Leader", "Amia\u0027s Limbo Token");
      Core.HuntMonster("mercutio", "Mercutio", "Mercutio\u0027s 2nd Circle Token");
      Core.HuntMonster("styx", "Cerberus", "Cerberus\u0027 3rd Circle Token");
      Core.HuntMonster("styx", "Wrathful Soul", "Wrathful Soul\u0027s 5th Circle Token");
      Core.HuntMonster("poisonforest", "Bandit", "Mercenary\u0027s 4th Circle Token");
      Core.HuntMonster("grimskullannex", "Grim Mage", "Grim Mage\u0027s 6th Circle Token");
      Core.HuntMonster("bloodtitan", "Blood Titan", "Blood Titan\u0027s 7th Circle Token", true);
      Core.HuntMonster("oaklore", "Undead Thief", "Undead Thief\u0027s 8th Circle Token");
      Core.HuntMonster("dreamnexus", "Khasaanda", "Khasaanda\u0027s 9th Circle Token");
      Core.EnsureComplete(4103);
      Bot.Wait.ForPickup("*");
      if (!infiniteFarm) {
        break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PurgatorioCharade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
