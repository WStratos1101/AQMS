// Transpiled by AQMS Roslyn AST Transpiler from Nation/SuppliesToSpinTheWheelofChance.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var SwindlesReturnItem = globalThis.SwindlesReturnItem = { All: 0, Tainted_Gem: 1, Dark_Crystal_Shard: 2, Diamond_of_Nulgath: 3, Gem_of_Nulgath: 4, Blood_Gem_of_the_Archfiend: 5, Receipt_of_Swindle: 6 };
var SuppliesReward = globalThis.SuppliesReward = { All: 0, Tainted_Gem: 1, Dark_Crystal_Shard: 2, Diamond_of_Nulgath: 3, Voucher_of_Nulgath: 4, Voucher_of_Nulgath_NonMem: 5, Gem_of_Nulgath: 6, Unidentified_10: 7, Essence_of_Nulgath: 8 };
var SuppliesToSpinTheWheelofChance = globalThis.SuppliesToSpinTheWheelofChance = class SuppliesToSpinTheWheelofChance {
  constructor() {
    this.OptionsStorage = "SuppliesOptions";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.SuppliesRewards.Concat(this.Nation.SwindlesReturnRewards) || [])));
    Core.SetOptions();
    this.DoSupplies();
    Core.SetOptions(false);
  }
  DoSupplies() {
    let maxSwindles = null;
    let maxSupplies = null;
    let swindlesReturnItem = this.GetNormalizedConfigItem("SwindlesReturnItem", null);
    let suppliesItem = this.GetNormalizedConfigItem("SuppliesReward", null);
    let supplies = this.LoadQuestWithRetry(2857, "Supplies");
    let swindlesReturn = this.LoadQuestWithRetry(7551, "Swindle\u0027s Return");
    if (((supplies == null) || (swindlesReturn == null))) {
      Core.Logger("Exiting - failed to load required quests (bot stopped).");
      return;
    }
    let combinedRewards = this.BuildCombinedRewardsList(supplies, swindlesReturn);
    this.LogSuppliesConfiguration(combinedRewards, maxSupplies, maxSwindles);
    this.ProcessRewards(combinedRewards, supplies, swindlesReturn, suppliesItem, swindlesReturnItem);
  }
  GetNormalizedConfigItem(configKey, isMaxAll) {
    let item = ((__c => __c == null ? null : String(__c))(Bot.Config.Get(configKey)));
    (isMaxAll = (item === "All"));
    if (isMaxAll) {
      return null;
    }
    return ((item === "Voucher_of_Nulgath_NonMem") ? "Voucher of Nulgath (non-mem)" : ((__c => __c == null ? null : String(__c || "").replaceAll("_", " "))(item)));
  }
  LoadQuestWithRetry(questId, questName) {
    while (!Bot.ShouldStop()) {
      let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(questId)));
      if ((quest != null)) {
        return quest;
      }
      Core.Logger(`Failed to load quest ${questId} (${questName}). Retrying...`);
      Core.Sleep();
    }
    return null;
  }
  BuildCombinedRewardsList(supplies, swindlesReturn) {
    let combinedRewards = [];
    (combinedRewards.push(...((supplies.Rewards || []).filter((r => (((r != null) && (this.Nation.SuppliesRewards || []).includes(r.Name)) && !Core.CheckInventory(r.ID, r.MaxStack)))).DistinctBy((r => r.ID)) || [])));
    (combinedRewards.push(...((swindlesReturn.Rewards || []).filter((r => (((r != null) && (this.Nation.SwindlesReturnRewards || []).includes(r.Name)) && !Core.CheckInventory(r.ID, r.MaxStack)))).DistinctBy((r => r.ID)) || [])));
    return Array.from(combinedRewards.DistinctBy((r => r.ID)) || []);
  }
  LogSuppliesConfiguration(rewards, maxSupplies, maxSwindles) {
    const __self = this;
    function Flag(v) {
      return (v ? "\u2713" : "\u2717");
    }
    let rewardNames = ((rewards || []).map((r => r.Name)) || []).join(", ");
    Core.Logger((`(STStW) Rewards: ${rewardNames}\n` + `Supplies: ${Flag(maxSupplies)} | Swindles: ${Flag(maxSwindles)}`), "STStW Config");
  }
  ProcessRewards(combinedRewards, supplies, swindlesReturn, suppliesItem, swindlesReturnItem) {
    let returnSupplies = null;
    for (const item of __iter(combinedRewards)) {
      if (Core.CheckInventory(item.ID, item.MaxStack)) {
        Core.Logger(`Skipping ${item.Name} - already at max stack (${item.MaxStack})`);
        continue;
      }
      Core.FarmingLogger(item.Name, item.MaxStack);
      if (((suppliesItem != null) && Core.CheckInventory(suppliesItem, this.GetRewardMaxStack(supplies, suppliesItem)))) {
        (suppliesItem = null);
      }
      if (((swindlesReturnItem != null) && Core.CheckInventory(swindlesReturnItem, this.GetRewardMaxStack(swindlesReturn, swindlesReturnItem)))) {
        (swindlesReturnItem = null);
      }
      (swindlesReturnItem = swindlesReturnItem ?? this.GetNextNonMaxedReward(swindlesReturn, this.Nation.SwindlesReturnRewards));
      (suppliesItem = suppliesItem ?? this.GetNextNonMaxedReward(supplies, this.Nation.SuppliesRewards));
      let currentSuppliesItem = (suppliesItem ?? (((this.Nation.SuppliesRewards || []).includes(item.Name) ? item.Name : null)));
      let currentSwindlesItem = (swindlesReturnItem ?? (((this.Nation.SwindlesReturnRewards || []).includes(item.Name) ? item.Name : null)));
      if ((currentSuppliesItem == null)) {
        Core.Logger("All Supplies items are maxed");
      }
      if ((currentSwindlesItem == null)) {
        Core.Logger("All Swindle\u0027s Return items are maxed - Return Policy will be disabled");
      }
      let suppliesMaxStack = ((currentSuppliesItem != null) ? this.GetRewardMaxStack(supplies, currentSuppliesItem) : 0);
      let swindlesMaxStack = ((currentSwindlesItem != null) ? this.GetRewardMaxStack(swindlesReturn, currentSwindlesItem) : 0);
      let returnPolicyActive = ((Core.CBOBool("Nation_ReturnPolicyDuringSupplies", null) && returnSupplies) && (currentSwindlesItem != null));
      this.Nation.Supplies(currentSuppliesItem, suppliesMaxStack, Bot.Config.Get("UltraAlteon"), Bot.Config.Get("KeepVoucher"), Bot.Config.Get("AssistantDuring"), currentSwindlesItem, returnPolicyActive, Bot.Config.Get("VoucherItemQuestDuring"), Bot.Config.Get("HydraChallenge"));
    }
  }
  GetNextNonMaxedReward(quest, validRewards) {
    if (((quest?.Rewards) == null)) {
      Core.Logger(`Quest rewards are null for quest ${((quest?.ID) ?? 0)}`);
      return null;
    }
    let allItems = Bot.Inventory.Items.Concat(Bot.Bank.Items);
    return ((((quest.Rewards || []).filter((r => (((r != null) && (validRewards || []).includes(r.Name)) && !(allItems || []).some((i => ((i.ID === r.ID) && (i.Quantity >= r.MaxStack))))))) || []).map((r => r.Name)) || [])[0] ?? null);
  }
  GetRewardMaxStack(quest, itemName) {
    let reward = ((__c => __c == null ? null : ((__c || []).find((x => ((x != null) && (x.Name === itemName)))) ?? null))(quest.Rewards));
    let maxStack = ((reward?.MaxStack) ?? 0);
    if ((maxStack === 0)) {
      Core.Logger(`Warning: Could not find max stack for '${itemName}' in quest ${quest.ID}`);
    }
    return maxStack;
  }
};
SuppliesToSpinTheWheelofChance.SwindlesReturnItem = SwindlesReturnItem;
SuppliesToSpinTheWheelofChance.prototype.SwindlesReturnItem = SwindlesReturnItem;
SuppliesToSpinTheWheelofChance.SuppliesReward = SuppliesReward;
SuppliesToSpinTheWheelofChance.prototype.SuppliesReward = SuppliesReward;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SuppliesToSpinTheWheelofChance();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
