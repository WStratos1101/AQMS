// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/SweetSummerTreats.cs

var SweetSummerTreats = globalThis.SweetSummerTreats = class SweetSummerTreats {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetTreats();
    Core.SetOptions(false);
  }
  GetTreats() {
    if (!Core.isSeasonalMapActive("summerbreak")) {
      return;
    }
    let rewards = ["Sunflower Outfit", "SunFlower Locks", "Sunflower Hair"];
    if (Core.CheckInventory(rewards, false)) {
      return;
    }
    Core.AddDrop(rewards);
    Core.RegisterQuests(7578);
    while ((!Bot.ShouldStop() && Core.CheckInventory(rewards))) {
      Core.HuntMonster("summerbreak", "Ice Cream Shark", "Icecream Shark", 3, false);
      Core.HuntMonster("summerbreak", "MMMirage", "MMMirage", 3, false);
      Core.HuntMonster("summerbreak", "Bananasplit", "Bananasplit", 3, false);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SweetSummerTreats();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
