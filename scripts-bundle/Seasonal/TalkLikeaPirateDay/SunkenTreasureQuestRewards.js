// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/SunkenTreasureQuestRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");

var SunkenTreasure = globalThis.SunkenTreasure = class SunkenTreasure {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let i = 0;
    let RewardOptions = Core.EnsureLoad(7715).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(7715);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.HuntMonster("Pirates", "Shark Bait", "Waterlogged Chest", false);
          Core.HuntMonster("Pirates", "Fishman Soldier", "Rusty Key", false);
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
  const __inst = new SunkenTreasure();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
