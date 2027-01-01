// Transpiled by AQMS Roslyn AST Transpiler from Other/DeathKnightLootQuest.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/AranxQuests.js");

var DeathKnightLootChestQuest = globalThis.DeathKnightLootChestQuest = class DeathKnightLootChestQuest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get AR() { return __singleton("AranxQuests"); }
  set AR(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Cf() { return __singleton("CoreFarms"); }
  set Cf(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    this.RandomReward(6509);
    Core.SetOptions(true);
  }
  DoQuest() {
    this.QuestsIfNeeded();
  }
  RandomReward(questID = 6509) {
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(questID);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.HuntMonster("ivoliss", "ivoliss", "Loot Key", 6, true, false);
        }
      }
    }
  }
  QuestsIfNeeded() {
    this.AR.StoryLine();
  }
  RequiredItems(items) {
    if ((Core.CheckInventory(items) || (items == null))) {
      return;
    } else {
      Core.Logger("Required Items not found, Stopping", true);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeathKnightLootChestQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
