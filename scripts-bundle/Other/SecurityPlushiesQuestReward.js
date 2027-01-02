// Transpiled by AQMS Roslyn AST Transpiler from Other/SecurityPlushiesQuestReward.cs
if (typeof Include === "function") Include("CoreFarms.js");

var SecurityPlushiesQuestRewards = globalThis.SecurityPlushiesQuestRewards = class SecurityPlushiesQuestRewards {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards(QuestID = 9731) {
    let RewardOptions = Core.EnsureLoad(QuestID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        return;
      }
      Core.Logger((Core.CheckInventory(Reward.ID, false) ? `${Reward.Name}: ✅` : `${Reward.Name} ❌`));
      Core.RegisterQuests(QuestID);
      Core.FarmingLogger(Reward.Name, 1);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID))) {
        Core.HuntMonster("midnightzone", "Vowed ShadowSlayer", "Nightmare-Resistant Thread", 10, false);
      }
      Core.CancelRegisteredQuests();
      Core.JumpWait();
      Core.ToBank(Reward.Name);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SecurityPlushiesQuestRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
