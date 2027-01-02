// Transpiled by AQMS Roslyn AST Transpiler from Other/ZodiacQuests/AriesChrysomallusRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AriesChrysomallusRewards = globalThis.AriesChrysomallusRewards = class AriesChrysomallusRewards {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Example();
    Core.SetOptions(false);
  }
  Example() {
    if (Core.CheckInventory(Core.QuestRewards(9192))) {
      return;
    }
    let RewardOptions = Core.EnsureLoad(9192).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.EnsureAccept(9192);
          Core.KillMonster("Kolyaban", "r2", "Left", "*", "Darkblood Starshard", 20, false, false);
          Core.EnsureComplete(9192, Reward.ID);
        }
      }
      Core.CancelRegisteredQuests();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AriesChrysomallusRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
