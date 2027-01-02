// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/TendurrrTheAssistantQuests.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var RewardsSelection = globalThis.RewardsSelection = { Tendurrr_on_your_Back: 0, Asuka_Flaming_Stick: 1, Tendurrr_Flaming_Stick: 2, Tendurrr_Morph: 3, All: 4 };
var TendurrrTheAssistantQuests = globalThis.TendurrrTheAssistantQuests = class TendurrrTheAssistantQuests {
  constructor() {
    this.OptionsStorage = "Reward Select";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Rewards = ["Tendurrr on your Back", "Asuka\u0027s Flaming Stick", "Tendurrr\u0027s Flaming Stick", "Tendurrr Morph"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    Core.SetOptions();
    this.TendurrItems(Bot.Config.Get("RewardsSelection"));
    Core.SetOptions(false);
  }
  TendurrItems(reward = RewardsSelection.All) {
    Core.AddDrop(this.Nation.bagDrops);
    Core.AddDrop(this.Rewards);
    if (!Core.CheckInventory("Tendurrr The Assistant")) {
      Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Tendurrr The Assistant", false);
    }
    this.Nation.FarmUni13(1);
    if (((reward !== RewardsSelection.All) && (reward >= this.Rewards.length))) {
      Core.Logger(`Invalid Tendurrr reward selection: ${reward}`);
      return;
    }
    let questRewards = Core.EnsureLoad(5814).Rewards;
    let selectedReward = ((reward === RewardsSelection.All) ? null : questRewards.Find((x => (x.Name === this.Rewards[reward]))));
    if (((reward !== RewardsSelection.All) && (selectedReward == null))) {
      Core.Logger(`Could not find the quest reward for ${reward}.`);
      return;
    }
    let iteration = 1;
    while ((!Bot.ShouldStop() && (((reward === RewardsSelection.All) ? !Core.CheckInventory(this.Rewards, false) : !Core.CheckInventory(selectedReward.ID, false))))) {
      if ((reward === RewardsSelection.All)) {
        Core.Logger(`Farming Tendurrr rewards (attempt ${iteration++})`);
      } else {
        Core.Logger(`Farming ${selectedReward.Name}`);
      }
      Core.EnsureAccept(5814);
      this.Nation.ApprovalAndFavor(500, 500);
      this.Nation.EssenceofNulgath(20);
      this.Nation.FarmGemofNulgath(30);
      this.Nation.FarmDarkCrystalShard(30);
      this.Nation.FarmTaintedGem(30);
      this.Nation.FarmDiamondofNulgath(30);
      this.Nation.FarmVoucher(true);
      this.Nation.FarmBloodGem(10);
      this.Nation.FarmTotemofNulgath(3);
      if (Bot.ShouldStop()) {
        break;
      }
      if ((reward === RewardsSelection.All)) {
        if (!Core.EnsureCompleteChoose(5814, this.Rewards)) {
          Core.Logger("Failed to collect a Tendurrr reward. Stopping to prevent an endless farming loop.");
          return;
        }
      } else {
        Core.EnsureComplete(5814, selectedReward.ID);
      }
    }
    if ((!Bot.ShouldStop() && Core.CheckInventory(this.Rewards, false))) {
      Core.Logger("All Tendurrr rewards are owned.");
    }
  }
};
TendurrrTheAssistantQuests.RewardsSelection = RewardsSelection;
TendurrrTheAssistantQuests.prototype.RewardsSelection = RewardsSelection;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TendurrrTheAssistantQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
