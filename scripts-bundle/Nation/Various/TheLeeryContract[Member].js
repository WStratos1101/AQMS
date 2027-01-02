// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/TheLeeryContract[Member].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var RewardsSelection = globalThis.RewardsSelection = { Ddog_Sea_Serpent_Sword: 4766, Godly_Golden_Dragon_Axe: 4724, Corpse_Maker_of_Nulgath: 4764, All: 9999 };
var TheLeeryContract = globalThis.TheLeeryContract = class TheLeeryContract {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "The Leery Contract";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Rewards = ["Ddog Sea Serpent Sword", "Godly Golden Dragon Axe", "Corpse Maker of Nulgath"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    this.QuestItems();
    Core.SetOptions(false);
  }
  QuestItems(reward = RewardsSelection.All) {
    if (!Core.IsMember) {
      Core.Logger("You need to be a member to do this quest.");
      return;
    }
    let RewardOptions = Array.from((Core.EnsureLoad(554).Rewards || []).map((x => x.Name)) || []);
    Core.AddDrop(RewardOptions);
    let getAll = (Bot.Config.Get("RewardSelect") === 9999);
    let item = null;
    if (!getAll) {
      (item = Core.EnsureLoad(554).Rewards.Find((x => (x.ID === Bot.Config.Get("RewardSelect")))));
      if ((item == null)) {
        Core.Logger(`${Bot.Config.Get("RewardSelect")} not found in Quest Rewards`);
        return;
      }
      if (Core.CheckInventory(item.Name)) {
        return;
      }
      Core.FarmingLogger(item.Name, 1);
    }
    while ((getAll ? !Core.CheckInventory(RewardOptions) : !Core.CheckInventory(item.Name))) {
      Core.EnsureAccept(554);
      this.Nation.FarmUni13(1);
      Core.HuntMonster("EvilWarNul", "Undead Legend", "Undead Legend Rune");
      if (!getAll) {
        Core.EnsureComplete(554, item.ID);
      } else {
        Core.EnsureCompleteChoose(554);
      }
    }
  }
};
TheLeeryContract.RewardsSelection = RewardsSelection;
TheLeeryContract.prototype.RewardsSelection = RewardsSelection;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheLeeryContract();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
