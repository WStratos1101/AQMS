// Transpiled by AQMS Roslyn AST Transpiler from Other/MindBreakingItIn.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MindBreakingItIn = globalThis.MindBreakingItIn = class MindBreakingItIn {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    let RewardOptions = Core.EnsureLoad(7672).Rewards;
    let RewardsList = [];
    let RewardList = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    let Rewards = Array.from(RewardList || []);
    if (Core.CheckInventory(Rewards)) {
      return;
    }
    if (!Core.CheckInventory("MindBreaker")) {
      this.Adv.BuyItem("Battleon", 373, "MindBreaker");
      this.Adv.RankUpClass("MindBreaker");
    }
    for (let i = 0; (i < Rewards.length); i++) {
      if (!Core.CheckInventory(Rewards[i])) {
        Core.Logger(`Getting ${Rewards[i]}`);
        Core.EnsureAccept(7672);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("Somnia", "Deorysa", "Dream Devourers Vanquished", 50, false);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("Somnia", "NightWyrm", "Nightwyrm Vanquished");
        Core.EnsureCompleteChoose(7672, [Rewards[i]]);
      }
    }
    Core.ToBank(Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MindBreakingItIn();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
