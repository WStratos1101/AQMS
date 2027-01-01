// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/Mmmm,Meaty(or)(MeatyShard).cs
if (typeof Include === "function") Include("CoreStory.js");

var MmmmMeatyQuest = globalThis.MmmmMeatyQuest = class MmmmMeatyQuest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Meaty Shard"));
    Core.SetOptions();
    this.CompleteQuests();
    Core.SetOptions(false);
  }
  CompleteQuests() {
    if (!Core.isSeasonalMapActive("MeateorTown")) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(8613).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      (RewardsList.push(Item.Name));
    }
    let Rewards = Array.from(RewardsList || []);
    Core.AddDrop(Rewards);
    Core.AddDrop(["Meaty Shard", "Meateor Shard"]);
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(8612)) {
      Core.EnsureAccept(8612);
      Core.KillMonster("MeateorTown", "r9", "Right", "Giant ChickenCow", "ChickenCow Tamed", true);
      Core.EnsureComplete(8612);
    }
    while ((!Bot.ShouldStop() && (!Core.CheckInventory(Rewards)))) {
      Core.EnsureAccept(8613);
      Core.KillMonster("MeateorTown", "r9", "Right", "Giant ChickenCow", "Meaty Shard", true);
      Core.EnsureComplete(8613);
      Bot.Wait.ForPickup("*");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MmmmMeatyQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
