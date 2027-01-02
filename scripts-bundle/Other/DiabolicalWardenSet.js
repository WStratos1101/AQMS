// Transpiled by AQMS Roslyn AST Transpiler from Other/DiabolicalWardenSet.cs
if (typeof Include === "function") Include("CoreFarms.js");

var DiabolicalWarden = globalThis.DiabolicalWarden = class DiabolicalWarden {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetDrops();
    Core.SetOptions(false);
  }
  GetDrops() {
    let rewards = ["Diabolical Warden", "Diabolical Warden\u0027s Hair", "Diabolical Warden\u0027s Twintails", "Diabolical Warden\u0027s Visage", "Diabolical Warden\u0027s Visage \u002B Locks", "Diabolical Zealot\u0027s Locks", "Diabolical Zealot\u0027s Ponytail"];
    if (Core.CheckInventory(rewards)) {
      Core.Logger("You already have all of the items.");
      return;
    }
    Core.AddDrop(rewards);
    Core.EquipClass(ClassType.Solo);
    Bot.Quests.UpdateQuest(9044);
    for (const Reward of __iter(rewards)) {
      if (Core.CheckInventory(Reward)) {
        Core.ToBank(Reward);
        continue;
      }
      Core.FarmingLogger(Reward, 1);
      Core.HuntMonster("brokenwoods", "Eldritch Amalgamation", Reward, false, false);
      Core.ToBank(Reward);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DiabolicalWarden();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
