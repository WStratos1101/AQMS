// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/Un-LifeguardQuest.cs

var UnLifeGuardQuest = globalThis.UnLifeGuardQuest = class UnLifeGuardQuest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetItems();
    Core.SetOptions(false);
  }
  GetItems() {
    if (!Core.isSeasonalMapActive("summerbreak")) {
      return;
    }
    let nonMemrewards = ["LifeGuard", "LifeGuard Cap \u002B Locks", "LifeGuard Cap", "LifeGuard Tube"];
    let memRewards = ["LifeGuard", "LifeGuard Cap \u002B Locks", "LifeGuard Cap", "LifeGuard Tube", "LifeGuard Tube of DOOM"];
    let rewards = (Core.IsMember ? memRewards : nonMemrewards);
    if (Core.CheckInventory(rewards, false)) {
      return;
    }
    Core.AddDrop(rewards);
    Core.RegisterQuests(7579);
    while ((!Bot.ShouldStop() && Core.CheckInventory(rewards))) {
      Core.HuntMonster("summerbreak", "Cyborg Shark", "Cyborg Shark Tooth", 7, false);
      Core.Sleep();
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnLifeGuardQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
