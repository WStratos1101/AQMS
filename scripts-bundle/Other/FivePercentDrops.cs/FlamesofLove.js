// Transpiled by AQMS Roslyn AST Transpiler from Other/FivePercentDrops.cs/FlamesofLove.cs

var FlamesofLove = globalThis.FlamesofLove = class FlamesofLove {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.FoL();
    Core.SetOptions(false);
  }
  FoL() {
    let rewards = Array.from(Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(10787))).Rewards || []);
    if (Core.CheckInventory(rewards)) {
      return;
    }
    Core.AddDrop(rewards);
    Core.RegisterQuests(10787);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards))) {
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("fireplanewar", "Shadefire Onslaught", "Flame of Passion", 8);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("skytower", "Sunstone", "Sunlit Warmth", 8);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FlamesofLove();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
