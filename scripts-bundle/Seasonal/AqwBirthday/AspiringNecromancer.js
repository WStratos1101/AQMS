// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/AspiringNecromancer.cs
if (typeof Include === "function") Include("CoreFarms.js");

var AspiringNecromancer = globalThis.AspiringNecromancer = class AspiringNecromancer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Example();
    Core.SetOptions(false);
  }
  Example() {
    let Quest1Rewards = (Array.from((Core.EnsureLoad(7751).Rewards || []).map((i => i.Name)) || []));
    let Quest2Rewards = (Array.from((Core.EnsureLoad(7752).Rewards || []).map((i => i.Name)) || []));
    let Quest3Rewards = (Array.from((Core.EnsureLoad(7753).Rewards || []).map((i => i.Name)) || []));
    let AllRewards = Array.from(Quest1Rewards.Concat(Quest2Rewards.Concat(Quest3Rewards)) || []);
    if (Core.CheckInventory(AllRewards, false)) {
      return;
    }
    Bot.Drops.Add(AllRewards);
    Core.RegisterQuests(7751);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Quest1Rewards, false))) {
      Core.HuntMonster("BattleunderA", "Skeletal Warrior", "Skeleton Captured", 10, false);
    }
    Core.JumpWait();
    Core.CancelRegisteredQuests();
    Core.ToBank(AllRewards);
    Core.RegisterQuests(7752);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Quest2Rewards, false))) {
      Core.HuntMonster("DoomWood", "Doomwood Bonemuncher", "Bones Collected", 15, false);
    }
    Core.JumpWait();
    Core.CancelRegisteredQuests();
    Core.ToBank(AllRewards);
    Bot.Quests.UpdateQuest(2060);
    Bot.Quests.UpdateQuest(3019);
    Core.RegisterQuests(7753);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Quest3Rewards, false))) {
      Core.HuntMonsterMapID("necrodungeon", 46, "Dracolich Head");
      Core.HuntMonsterMapID("necrodungeon", 47, "Yet Another Dracolich Head");
      Core.HuntMonsterMapID("necrodungeon", 49, "More Dracolich Heads");
      Core.HuntMonster("underrealm", "Agony", "Fresh Agony Wraps", 5, false);
    }
    Core.JumpWait();
    Core.CancelRegisteredQuests();
    Core.ToBank(AllRewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AspiringNecromancer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
