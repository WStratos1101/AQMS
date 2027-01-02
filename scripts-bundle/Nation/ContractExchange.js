// Transpiled by AQMS Roslyn AST Transpiler from Nation/ContractExchange.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var ContractExchanging = globalThis.ContractExchanging = class ContractExchanging {
  constructor() {
    this.OptionsStorage = "ContractExchange";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({}), ({}), ({})];
    this.ContractExchangeItems = ["Drudgen the Assistant", "Tainted Gem", "Dark Crystal Shard", "Gem of Nulgath", "Blood Gem of the Archfiend"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.ContractExchangeItems || [])));
    Core.SetOptions();
    this.ContractExchange();
    Core.SetOptions(false);
  }
  ContractExchange() {
    if (!Core.CheckInventory("Drudgen the Assistant")) {
      Core.Logger("Missing: Drudgen the Assistant pet.", true);
      return;
    }
    Core.AddDrop(Array.from(this.ContractExchangeItems.Concat(this.Nation.bagDrops) || []));
    let maxOrChoose = Bot.Config.Get("MaxorChoose");
    let rewardSelectAll = (Bot.Config.Get("RewardSelect") === ContractExchangeRewards.All);
    let taintedGem = Bot.Config.Get("Tainted Gem");
    let darkCrystalShard = Bot.Config.Get("Dark Crystal Shard");
    let gemOfNulgath = Bot.Config.Get("Gem of Nulgath");
    let bloodGemOfArchfiend = Bot.Config.Get("Blood Gem of the Archfiend");
    if (maxOrChoose) {
      if (((((!rewardSelectAll || !taintedGem) || !darkCrystalShard) || !gemOfNulgath) || !bloodGemOfArchfiend)) {
        Core.Logger("Options conflict: Max bags is true, but ChooseReward must be set to All, and the last 4 options must be true. Setting MaxorChoose to false.", true);
      }
    }
    for (const reward of __iter((Enum.GetValues("ContractExchangeRewards").Cast() || []).filter((r => (r !== ContractExchangeRewards.All))))) {
      let rewardName = ((__c => __c == null ? null : String(__c || "").replaceAll("_", " "))(Enum.GetName("ContractExchangeRewards", reward)));
      let item = ((Core.EnsureLoad(870).Rewards || []).find((x => (x.Name === rewardName))) ?? null);
      if ((item == null)) {
        Core.Logger(`Item with name '${rewardName}' not found.`, true);
        continue;
      }
      if (!Bot.Config.Get(rewardName)) {
        continue;
      }
      if ((maxOrChoose && ((((!taintedGem || !darkCrystalShard) || !gemOfNulgath) || !bloodGemOfArchfiend)))) {
        Core.Logger("Options conflict: Max bags is true, but one of the last 4 options is false.", true);
      }
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.Name, item.MaxStack))) {
        this.Nation.FarmContractExchage(rewardName, item.MaxStack);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ContractExchanging();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
