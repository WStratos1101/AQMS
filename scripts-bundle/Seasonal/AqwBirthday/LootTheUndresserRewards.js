// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/LootTheUndresserRewards.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var LootTheUndresser = globalThis.LootTheUndresser = class LootTheUndresser {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    this.TOD.AntiqueShop();
    let RewardOptions = Core.EnsureLoad(5435).Rewards;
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
        Core.EnsureAccept(5435);
        Core.HuntMonster("cursedshop", "UnDresser", "Dressered Down", false);
        Core.EnsureComplete(5435, Reward.ID);
        Core.ToBank(Reward.ID);
      }
    }
    Core.Logger("all rewards gathered.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LootTheUndresser();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
