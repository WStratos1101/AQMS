// Transpiled by AQMS Roslyn AST Transpiler from Other/ZodiacQuests/VerdantVirgoRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");

var VerdantVirgo = globalThis.VerdantVirgo = class VerdantVirgo {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    if (Core.CheckInventory(Core.QuestRewards(9197))) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(9197).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.ID);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} obtained.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
      }
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name))) {
        Core.EnsureAccept(9197);
        Core.HuntMonster("underglade", "Forest Spirit", "Forest Star Shard", 50, false, false);
        Core.HuntMonster("underglade", "Tree Nymph", "Maiden\u0027s Star Shard", 50, false, false);
        Core.EnsureComplete(9197, Reward.ID);
        Core.ToBank(Reward.ID);
      }
    }
    Core.Logger("all rewards gathered.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VerdantVirgo();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
