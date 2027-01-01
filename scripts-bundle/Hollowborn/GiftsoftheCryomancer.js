// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/GiftsoftheCryomancer.cs
if (typeof Include === "function") Include("CoreFarms.js");

var GiftsoftheCryomancer = globalThis.GiftsoftheCryomancer = class GiftsoftheCryomancer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    if (Core.CheckInventory(Core.QuestRewards(9589), false)) {
      Core.Logger("All Rewards Obtained.");
      return;
    }
    Bot.Drops.Add(Core.QuestRewards(9589));
    Core.RegisterQuests(9589);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Core.QuestRewards(9589), false))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("shadowrealm", "Shadow Lord", "ShadowLord\u0027s Aura");
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("icedungeon", "Ice Crystal", "Ice Crystal Shard", 10);
      Core.ToBank(Core.QuestRewards(9589));
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GiftsoftheCryomancer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
