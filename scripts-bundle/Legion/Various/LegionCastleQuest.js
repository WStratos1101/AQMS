// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/LegionCastleQuest.cs

var LegionCastleQuest = globalThis.LegionCastleQuest = class LegionCastleQuest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Example();
    Core.SetOptions(false);
  }
  Example() {
    let rewards = Core.QuestRewards(6822);
    if (Core.CheckInventory(rewards, false)) {
      return;
    }
    if (!Core.CheckInventory("Legion Castle")) {
      Core.Logger("You do not own \u0022Legion Castle\u0022. Stopping the bot");
      return;
    }
    Core.AddDrop(rewards);
    Core.RegisterQuests(6822, 6742, 6743);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards))) {
      Core.KillMonster("legionarena", "r2", "Left", "*", "Challenger Slain", 12, true);
      Core.KillMonster("legionarena", "Boss", "Left", "Legion Fiend Rider", "Legion Fiend Rider Slain", 1, true);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionCastleQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
