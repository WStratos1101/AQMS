// Transpiled by AQMS Roslyn AST Transpiler from Nation/SwindlesReturnPolicy.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var RewardsSelection = globalThis.RewardsSelection = { Dark_Crystal_Shard: 4770, Diamond_of_Nulgath: 4771, Gem_of_Nulgath: 6136, Blood_Gem_of_the_Archfiend: 22332, Tainted_Gem: 4769, All: 0 };
var SwindlesReturnPolicy = globalThis.SwindlesReturnPolicy = class SwindlesReturnPolicy {
  constructor() {
    this.OptionsStorage = "SwindlesReturnPolicy";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.Receipt || [])));
    Core.SetOptions();
    this.DoSwindlesReturnPolicy(Bot.Config.Get("RewardSelect"));
    Core.SetOptions(false);
  }
  DoSwindlesReturnPolicy(reward = null, getAll = false) {
    Core.Logger(`Reward set to ${(((reward != null) ? String(String(reward.Value) || "").replaceAll("_", " ") : null))}`);
    if (((reward === RewardsSelection.All) || (reward == null))) {
      (getAll = true);
    }
    if (!getAll) {
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(7551)));
      if ((quest == null)) {
        Core.Logger("Quest 7551 not found.");
        return;
      }
      let item = ((quest.Rewards || []).find((x => (x.Name === String(String(reward.Value) || "").replaceAll("_", " ")))) ?? null);
      if ((item == null)) {
        Core.Logger(`Reward with name ${String(String(reward.Value) || "").replaceAll("_", " ")} not found in Quest Rewards.`);
        return;
      }
      Core.Logger(`Item Selected: ${item.Name}[${item.ID}]`);
      this.Nation.SwindleReturn(item.Name, item.MaxStack);
    } else {
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(7551)));
      if ((quest == null)) {
        Core.Logger("Quest 7551 not found.");
        return;
      }
      Core.Logger(("Maxing All Rewards from Swindles return:\n" + ((quest.Rewards || []).map((r => { let current = (Bot.TempInv.GetQuantity(r.Name) + Bot.Inventory.GetQuantity(r.Name)); let target = r.MaxStack; return `Farming ${r.Name} (${current}/${target})`;  })) || []).join("\n")));
      for (const thing of __iter(Core.EnsureLoad(7551).Rewards)) {
        if (Core.CheckInventory(thing.Name, thing.MaxStack)) {
          continue;
        }
        this.Nation.SwindleReturn(thing.Name, thing.MaxStack);
      }
    }
    Core.CancelRegisteredQuests();
  }
};
SwindlesReturnPolicy.RewardsSelection = RewardsSelection;
SwindlesReturnPolicy.prototype.RewardsSelection = RewardsSelection;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SwindlesReturnPolicy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
