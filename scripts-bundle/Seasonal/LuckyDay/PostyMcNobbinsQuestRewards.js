// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/LuckyDay/PostyMcNobbinsQuestRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var PostyMcNobbinsQuestRewards = globalThis.PostyMcNobbinsQuestRewards = class PostyMcNobbinsQuestRewards {
  constructor() {
    this.PotDrops = ["Leprechaun Ranger", "Leprechaun Ranger\u0027s TopHat", "Leprechaun Ranger\u0027s TopHat \u002B Locks", "Lucky Day TopHat", "Lucky Day TopHat \u002B Glasses", "Lucky Day TopHat \u002B Locks", "Lucky Emerald TopHat", "Lucky Emerald TopHat \u002B Glasses", "Lucky Emerald TopHat \u002B Locks", "Platinum Coin", "Rainbow Coin"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Platinum Coin", "Rainbow Coin"] || [])));
    Core.SetOptions();
    this.test1();
    Core.SetOptions(false);
  }
  AllRewards() {
    if (!Core.isSeasonalMapActive("luck")) {
      return;
    }
    let AllRewards = Array.from(((Core.EnsureLoad(5758).Rewards || []).map((i => i.Name))).Concat((Core.EnsureLoad(5759).Rewards || []).map((i => i.Name))).Concat((Core.EnsureLoad(5760).Rewards || []).map((i => i.Name))).Concat((Core.EnsureLoad(5761).Rewards || []).map((i => i.Name))).Concat(this.PotDrops) || []);
    Core.EquipClass(ClassType.Solo);
    this.Adv.SmartEnhance(Core.SoloClass);
    Bot.Drops.Add(AllRewards);
    Core.RegisterQuests(5758, 5759, 5760, 5761);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(AllRewards, false))) {
      Core.HuntMonster("luck", "Pot O\u0027 Gold", false);
    }
    Core.CancelRegisteredQuests();
    Core.ToBank(AllRewards);
  }
  test1() {
    Core.OneTimeMessage("ReadMe", "plese ignore the \u0022item cannot be added inventory\u0022 message ingame just means you already have the item in the bank, should only be doing this for the drops from the pot.", true, true);
    let rewards1 = Core.QuestRewards(5758);
    let rewards2 = Core.QuestRewards(5759);
    let rewards3 = Core.QuestRewards(5760);
    let rewards4 = Core.QuestRewards(5761);
    let AllDrops = Array.from(rewards1.Concat(rewards2).Concat(rewards3).Concat(rewards4).Concat(this.PotDrops) || []);
    for (const item of __iter(AllDrops)) {
      if (!Core.CheckInventory(item, false)) {
        Bot.Drops.Add(item);
      }
    }
    Core.AddDrop("Platinum Coin", "Rainbow Coin");
    Core.RegisterQuests(5758, 5759, 5760, 5761);
    for (const item of __iter(AllDrops)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(AllDrops, false))) {
        if (Core.CheckInventory(item, false)) {
          Core.Logger(`${item} already exists in Inventory/Bank`);
          Bot.Drops.Remove(item);
          return;
        }
        Core.FarmingLogger(item, 1);
        Core.HuntMonster("luck", "Pot O\u0027 Gold", item, false, false);
        Bot.Drops.Remove(item);
        Core.ToBank(item);
      }
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PostyMcNobbinsQuestRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
