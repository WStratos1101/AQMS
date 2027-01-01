// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/VoidWarlock.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/EnchantedNulgathNationHouse.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var VoidWarlock = globalThis.VoidWarlock = class VoidWarlock {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get ENNH() { return __singleton("EnhancedNulgathNationHouse"); }
  set ENNH(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetWarlock();
    Core.SetOptions(false);
  }
  GetWarlock(singleToolReward = null, singleTouchReward = null) {
    const __self = this;
    this.ENNH.GetENNH();
    function LoadRewards(questID, singleReward) {
      let rewards = Core.EnsureLoad(questID).Rewards;
      return ((singleReward == null) ? rewards : Array.from((rewards || []).filter((r => (r.Name === singleReward))) || []));
    }
    let ToolsRewards = LoadRewards(6683, singleToolReward);
    let TouchRewards = LoadRewards(6684, singleTouchReward);
    (ToolsRewards.Concat(TouchRewards) || []).forEach((item => Bot.Drops.Add(item.Name)));
    Bot.Drops.Add(Array.from(this.Nation.bagDrops.Concat(["Brittney\u0027s Winter Diamond"]) || []));
    Core.Logger("Starting [Tools for the Job] Quest");
    for (const reward of __iter(ToolsRewards)) {
      if (Core.CheckInventory(reward.ID, false)) {
        continue;
      }
      Core.FarmingLogger(reward.Name, 1);
      Core.EnsureAccept(6683);
      Core.HuntMonster("northlands", "Aisha\u0027s Drake", "Brittney\u0027s Winter Diamond", 1, false);
      this.Nation.FarmUni13(2);
      this.Nation.FarmVoucher(false);
      this.Nation.FarmBloodGem(90);
      this.Nation.FarmTaintedGem(100);
      Core.EnsureComplete(6683, reward.ID);
      Bot.Wait.ForQuestComplete(6683);
      Core.ToBank(reward.ID);
      GC.Collect();
      GC.WaitForPendingFinalizers();
    }
    Core.Logger("All drops acquired from [Tools for the Job] Quest");
    Core.Logger("Starting [Corrupted Touch] Quest");
    for (const reward of __iter(TouchRewards)) {
      if (Core.CheckInventory(reward.ID, false)) {
        continue;
      }
      Core.FarmingLogger(reward.Name, 1);
      Core.EnsureAccept(6684);
      this.Nation.FarmUni13(1);
      this.Nation.FarmVoucher(true);
      this.Nation.FarmDiamondofNulgath(75);
      this.Nation.FarmGemofNulgath(100);
      this.Nation.FarmTaintedGem(75);
      this.Nation.ApprovalAndFavor(1000, 0);
      Core.HuntMonster("northlands", "Aisha\u0027s Drake", "Brittney\u0027s Winter Diamond", 1, false);
      Core.EnsureComplete(6684, reward.ID);
      Bot.Wait.ForQuestComplete(6684);
      Core.ToBank(reward.ID);
      GC.Collect();
      GC.WaitForPendingFinalizers();
    }
    Core.Logger("All drops acquired from [Corrupted Touch] Quest");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidWarlock();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
