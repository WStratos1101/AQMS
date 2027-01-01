// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/DecorateYourSpace.cs

var DecorateYourSpace = globalThis.DecorateYourSpace = class DecorateYourSpace {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.Getthestuff();
    Core.SetOptions(false);
  }
  Getthestuff() {
    let RewardOptions = Core.EnsureLoad(7782).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      (RewardsList.push(Item.Name));
    }
    let Rewards = Array.from(RewardsList || []);
    Core.AddDrop(Rewards);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(7782);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards))) {
      Core.KillMonster("yokaigrave", "r2", "Left", "*", "Graves Cleared", 10, false);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DecorateYourSpace();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
