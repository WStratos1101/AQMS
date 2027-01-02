// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/RefreshmentRetrieval.cs
if (typeof Include === "function") Include("CoreStory.js");

var RefreshmentRetrieval = globalThis.RefreshmentRetrieval = class RefreshmentRetrieval {
  constructor() {
    this.questID = 9029;
    this.quant = 1;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.RandomReward(this.questID, this.quant);
    Core.SetOptions(false);
  }
  RandomReward(questID, quant) {
    this.QuestPreReq();
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(questID);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.HuntMonster("caroltown", "Frostval Deer", Reward.Name);
      }
    }
  }
  QuestPreReq() {
    if (Core.isCompletedBefore(9028)) {
      return;
    }
    Core.AddDrop("Red Ribbon");
    Core.EquipClass(ClassType.Solo);
    Core.EnsureAccept(9028);
    while ((!Bot.ShouldStop() && !Bot.Quests.CanComplete(9028))) {
      Core.HuntMonster("caroltown", "Frostval Tree");
    }
    Core.EnsureComplete(9028);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RefreshmentRetrieval();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
