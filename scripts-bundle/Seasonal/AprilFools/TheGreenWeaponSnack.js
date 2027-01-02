// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/TheGreenWeaponSnack.cs
if (typeof Include === "function") Include("CoreFarms.js");

var TheGreenWeaponSnack = globalThis.TheGreenWeaponSnack = class TheGreenWeaponSnack {
  constructor() {
    this.QuestID = 9692;
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    if ((!Core.isSeasonalMapActive("gardenquest") || Core.CheckInventory(Core.QuestRewards(this.QuestID), false))) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(this.QuestID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Solo);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        continue;
      }
      Core.Logger((Core.CheckInventory(Reward.ID, false) ? `${Reward.Name}: ✅` : `${Reward.Name} ❌`));
      Core.FarmingLogger(Reward.Name, 1);
      Core.RegisterQuests(this.QuestID);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID))) {
        Core.KillMonster("gardenquest", "r2", "Right", "Overconfident Radish", "Spices", 10, false, false);
        Core.KillMonster("gardenquest", "r3", "Right", "Silly Karrot", "Salt \u002B Sugar", 10, false, false);
        Core.KillMonster("gardenquest", "r7", "Right", "Vegetable Prince", "Cucumber", 10, false, false);
      }
      Core.CancelRegisteredQuests();
      Core.JumpWait();
      Core.ToBank(Reward.Name);
    }
    Core.AbandonQuest(this.QuestID);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheGreenWeaponSnack();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
