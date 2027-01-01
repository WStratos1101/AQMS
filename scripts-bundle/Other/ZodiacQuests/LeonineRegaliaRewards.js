// Transpiled by AQMS Roslyn AST Transpiler from Other/ZodiacQuests/LeonineRegaliaRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");

var LeonineRegalia = globalThis.LeonineRegalia = class LeonineRegalia {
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
    if (Core.CheckInventory(Core.QuestRewards(9196))) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(9196).Rewards;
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
        Core.EnsureAccept(9196);
        Core.HuntMonster("onslaughttower", "Golden Caster", "Burning Star Shard", 25, false, false);
        Core.HuntMonster("onslaughttower", "Maximillian Lionfang", "Regal Star Shard", 1, false, false);
        Core.EnsureComplete(9196, Reward.ID);
        Core.ToBank(Reward.ID);
      }
    }
    Core.Logger("All rewards gathered.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LeonineRegalia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
