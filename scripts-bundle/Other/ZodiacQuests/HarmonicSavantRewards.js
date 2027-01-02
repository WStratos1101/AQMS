// Transpiled by AQMS Roslyn AST Transpiler from Other/ZodiacQuests/HarmonicSavantRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");

var HarmonicSavant = globalThis.HarmonicSavant = class HarmonicSavant {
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
    if (Core.CheckInventory(Core.QuestRewards(9198))) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(9198).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.ID);
    }
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} obtained.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
      }
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name))) {
        Core.EnsureAccept(9198);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("skytower", "Aspect of Good", "Good Star Shard", 1, false, false);
        Core.HuntMonster("skytower", "Aspect of Evil", "Evil Star Shard", 1, false, false);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("astraviajudge", "Juror", "Judgement Star Shard", 25, false, false);
        Core.EnsureComplete(9198, Reward.ID);
        Core.ToBank(Reward.ID);
      }
    }
    Core.Logger("all rewards gathered.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HarmonicSavant();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
