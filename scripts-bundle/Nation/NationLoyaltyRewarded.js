// Transpiled by AQMS Roslyn AST Transpiler from Nation/NationLoyaltyRewarded.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var NationLoyaltyRewarded = globalThis.NationLoyaltyRewarded = class NationLoyaltyRewarded {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    let quest = Core.EnsureLoad(4749);
    let questRewards = ((quest?.Rewards) ?? []);
    let acceptRequirements = ((quest?.AcceptRequirements) ?? []);
    (Core.BankingBlackList.push(...(((((__c => __c == null ? null : (__c || []).map((item => (((__c => __c == null ? null : String(__c))(item)) ?? ""))))(questRewards)) ?? Enumerable.Empty())).Concat((((__c => __c == null ? null : (__c || []).map((item => (((__c => __c == null ? null : String(__c))(item)) ?? ""))))(acceptRequirements)) ?? Enumerable.Empty())) || [])));
    Core.SetOptions();
    this.FarmQuest(((__c => __c == null ? null : Array.from((((__c || []).map((x => (x?.Name))) || []).filter((x => !(!(x) || String(x).trim().length === 0))) || []).map((x => x)) || []))(questRewards)));
    Core.SetOptions(false);
  }
  FarmQuest(farmItems = null, quantity = 0) {
    let quest = Core.EnsureLoad(4749);
    let rewards = (quest?.Rewards);
    if (((farmItems == null) || (farmItems.length === 0))) {
      if (((rewards != null) && ((rewards || []).length > 0))) {
        for (const item of __iter((rewards || []).filter((x => (x != null))))) {
          let targetQty = ((quantity === 0) ? ((rewards.Find((x => ((x?.Name) === (item?.Name))))?.MaxStack) ?? 0) : quantity);
          if (!(!((item?.Name)) || String((item?.Name)).trim().length === 0)) {
            this.NLR([item.Name], targetQty);
          }
        }
      } else {
        Core.Logger("No rewards found for quest 4749. Skipping FarmQuest.");
      }
    } else {
      Core.AddDrop(Array.from((farmItems || []).filter((x => !(!(x) || String(x).trim().length === 0))) || []));
      this.Nation.NationRound4Medal();
      this.Nation.FarmUni13(1);
      for (const farmItem of __iter(farmItems)) {
        if ((!(farmItem) || String(farmItem).trim().length === 0)) {
          continue;
        }
        let reward = Core.InitializeWithRetries((() => ((__c => __c == null ? null : ((__c || []).find((x => ((x?.Name) === farmItem))) ?? null))(rewards))));
        if ((reward == null)) {
          Core.Logger(`Reward '${farmItem}' not found in quest 4749.`);
          continue;
        }
        if (Bot.Inventory.IsMaxStack(reward.ID)) {
          continue;
        }
        let targetQty = ((quantity === 0) ? reward.MaxStack : quantity);
        this.NLR([farmItem], targetQty);
      }
    }
  }
  NLR(items = null, quantity = 1) {
    if ((((items == null) || (items.length === 0)) || (items || []).every((item => ((!(item) || String(item).trim().length === 0) || Core.CheckInventory(item, quantity)))))) {
      Core.Logger((((items == null) || (items.length === 0)) ? "Items parameter is null or empty, skipping NLR." : `${((items || []).filter((x => !(!(x) || String(x).trim().length === 0))) || []).join(", ")} x${quantity} already in inventory. Skipping...`));
      return;
    }
    for (const item of __iter((items || []).filter((x => !(!(x) || String(x).trim().length === 0))))) {
      Core.FarmingLogger(item, quantity);
    }
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && (items || []).some((item => (!(!(item) || String(item).trim().length === 0) && !Core.CheckInventory(item, quantity)))))) {
      Core.EnsureAccept(4749);
      Core.KillMonster("dflesson", "r12", "Right", 29, 33257);
      Core.HuntMonster("aqlesson", "Carnax", "Carnax Eye");
      Core.HuntMonster("deepchaos", "Kathool", "Kathool Tentacle");
      Core.HuntMonster("lair", "Red Dragon", "Red Dragon\u0027s Fang");
      Core.HuntMonster("bloodtitan", "Blood Titan", "Blood Titan\u0027s Blade");
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Defeated Makai", 25, false);
      for (const item of __iter((items || []).filter((x => !(!(x) || String(x).trim().length === 0))))) {
        Bot.Wait.ForPickup(item);
      }
      Core.EnsureComplete(4749);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NationLoyaltyRewarded();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
