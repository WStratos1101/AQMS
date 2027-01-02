// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/FrostvalInJuly/TinselQuestRewards.cs

var TinselQuestRewards = globalThis.TinselQuestRewards = class TinselQuestRewards {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.AutoReward(8177);
    Core.SetOptions(true);
  }
  AutoReward(questID = 0) {
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    Bot.Drops.Add(Core.QuestRewards(questID));
    for (const item of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID))) {
        Core.EnsureAccept(questID);
        Core.HuntMonster("brightlights", "Snow Golem", "Cool Gift", false);
        Core.EnsureComplete(questID, item.ID);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TinselQuestRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
