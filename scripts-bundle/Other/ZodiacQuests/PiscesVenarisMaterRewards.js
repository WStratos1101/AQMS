// Transpiled by AQMS Roslyn AST Transpiler from Other/ZodiacQuests/PiscesVenarisMaterRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");

var PiscesVenarisMater = globalThis.PiscesVenarisMater = class PiscesVenarisMater {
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
    if (Core.CheckInventory(Core.QuestRewards(9145))) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(9145).Rewards;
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
        Core.EnsureAccept(9145);
        Core.KillMonster("natatorium", "r2", "Left", "Anglerfish", "Anglerfish Star Shard", 10, false, false);
        Core.KillMonster("natatorium", "r3", "Left", "Merdraconian", "Merdraconian Star Shard", 10, false, false);
        Core.EnsureComplete(9145, Reward.ID);
        Core.ToBank(Reward.ID);
      }
    }
    Core.Logger("all rewards gathered.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PiscesVenarisMater();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
