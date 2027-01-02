// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/FathersDay/OneFinalTaskRewards.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/FathersDay/HoratioQuests.js");

var OneFinaltTask = globalThis.OneFinaltTask = class OneFinaltTask {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get HQ() { return __singleton("HoratioQuests"); }
  set HQ(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(true);
  }
  DoQuest() {
    this.QuestsIfNeeded();
    this.AutoReward();
  }
  AutoReward(questID = 6948) {
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    Bot.Drops.Add(Core.QuestRewards(questID));
    for (const item of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID))) {
        Core.EnsureAccept(questID);
        Core.HuntMonster("nursery", "Skeletal Minion", "Treasure Found", 10, false, false);
        Core.EnsureComplete(questID, item.ID);
      }
    }
  }
  QuestsIfNeeded() {
    this.HQ.Horatio();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new OneFinaltTask();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
