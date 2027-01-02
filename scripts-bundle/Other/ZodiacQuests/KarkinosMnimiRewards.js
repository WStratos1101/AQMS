// Transpiled by AQMS Roslyn AST Transpiler from Other/ZodiacQuests/KarkinosMnimiRewards.cs

var KarkinosMnimi = globalThis.KarkinosMnimi = class KarkinosMnimi {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(true);
  }
  DoQuest() {
    this.AutoReward();
  }
  AutoReward(questID = 9195) {
    if (Core.CheckInventory(Core.QuestRewards(questID))) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    Bot.Drops.Add(Core.QuestRewards(questID));
    Core.EquipClass(ClassType.Farm);
    for (const item of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID))) {
        Core.EnsureAccept(questID);
        Core.HuntMonster("palooza", "Rock Lobster", "Lobster Shard", 20, false, false);
        Core.EnsureComplete(questID, item.ID);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KarkinosMnimi();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
