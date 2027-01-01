// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/SecondFirstMateQuestRewards.cs

var SecondFirstMate = globalThis.SecondFirstMate = class SecondFirstMate {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDrops();
    Core.SetOptions(false);
  }
  GetDrops() {
    let i = 0;
    let RewardOptions = Core.EnsureLoad(7714).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(7714);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.HuntMonster("pirates", "Undead Pirate", "Undead Pirates Cleared", 35);
          Bot.Wait.ForPickup(Reward.Name);
          i++;
          if (((i % 5) === 0)) {
            Core.JumpWait();
            Core.ToBank(QuestRewards);
          }
        }
      }
    }
    Core.CancelRegisteredQuests();
    Core.ToBank(QuestRewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SecondFirstMate();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
