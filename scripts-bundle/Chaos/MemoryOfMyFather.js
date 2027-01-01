// Transpiled by AQMS Roslyn AST Transpiler from Chaos/MemoryOfMyFather.cs

var MemoryOfMyFather = globalThis.MemoryOfMyFather = class MemoryOfMyFather {
  constructor() {
    this.Rewards = ["Royal Dictator\u0027s Formal Wear", "King Drakath Slugwrath Morph", "Royal Dictator\u0027s Ceremonial Cape", "Commemorative Statue of Slugwrath"];
    this.Core = Core;
    this.Bot = Bot;
  }
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    Core.SetOptions();
    try {
      this.GetRewards();
    } finally {
      Core.SetOptions(false);
    }
  }
  GetRewards() {
    Core.EquipClass(ClassType.Solo);
    Bot.Drops.Add(this.Rewards);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.Rewards, false))) {
      Core.EnsureAccept(10835);
      Core.HuntMonster("hiddenduat", "Pharaoh Neith", "Pharaoh Neith Defeated");
      Core.HuntMonster("deepforest", "Aberrant Horror", "Aberrant Horror Defeated");
      Core.HuntMonster("wardwarf", "Ultra D\u0027wain Jonsen", "Ultra D\u0027wain Jonsen Defeated");
      Core.HuntMonster("queenbattle", "Proto Chaos Champion", "Proto Chaos Champion Defeated");
      Core.EnsureComplete(10835);
      for (const reward of __iter(this.Rewards)) {
        Bot.Wait.ForPickup(reward);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MemoryOfMyFather();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
