// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/TwillySupportsYou.cs

var TwillySupportsYou = globalThis.TwillySupportsYou = class TwillySupportsYou {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDrops();
    Core.SetOptions(false);
  }
  GetDrops() {
    if ((!Core.CheckInventory("Twilly Supports You!") || Core.CheckInventory(Array.from((Core.EnsureLoad(9779).Rewards || []).map((x => x.Name)) || []), false))) {
      Core.Logger("You either don\u0027t have the \u0022Twilly Supports You!\u0022 pet or already have the rewards.");
      return;
    }
    let RewardOptions = Core.EnsureLoad(9779).Rewards;
    for (const item of __iter((RewardOptions || []).filter((x => ((x != null) && !Core.CheckInventory(x.ID, false)))))) {
      Bot.Drops.Add(item.ID);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.ID, false)) {
        continue;
      }
      Core.FarmingLogger(Reward.Name, 1);
      Core.EnsureAccept(9779);
      Core.HuntMonster("battlefowl", "Chickencow", "Sammich", false);
      Core.EnsureComplete(9779, Reward.ID);
      Core.JumpWait();
      Core.ToBank(Reward.ID);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TwillySupportsYou();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
