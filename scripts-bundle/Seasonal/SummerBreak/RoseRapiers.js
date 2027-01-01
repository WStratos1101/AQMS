// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/RoseRapiers.cs

var RoseRapiers = globalThis.RoseRapiers = class RoseRapiers {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetWeapons();
    Core.SetOptions(true);
  }
  GetWeapons() {
    if (!Core.isSeasonalMapActive("Summerhub")) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(9278).Rewards;
    Bot.Drops.Add(Core.QuestRewards(9278));
    Bot.Drops.Add(["Rose Clue", "Not the Bush You Were Looking For", "Compass Rose"]);
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.ID);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID))) {
        Core.EnsureAcceptmultiple([9275, 9276, 9277, 9278]);
        Core.HuntMonster("underglade", "Lunamoss", "Found the Rose Clue");
        Core.EnsureComplete(9275);
        Core.HuntMonster("terrarium", "Shambush", "Found the Not the Bush Clue");
        Core.EnsureComplete(9276);
        Core.HuntMonster("elemental", "Tree of Destiny", "Found the Compass Rose Clue");
        Core.EnsureComplete(9277);
        Core.HuntMonster("runedwoods", "Jir\u0027abin", "Found the Rose Blades!");
        Core.EnsureComplete(9278, item.ID);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RoseRapiers();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
