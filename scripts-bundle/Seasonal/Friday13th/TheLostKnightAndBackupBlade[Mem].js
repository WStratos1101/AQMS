// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/TheLostKnightAndBackupBlade[Mem].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/Story/CoreFriday13th.js");

var TheLostKnightAndBackupBlade = globalThis.TheLostKnightAndBackupBlade = class TheLostKnightAndBackupBlade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get F13() { return __singleton("CoreFriday13th"); }
  set F13(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let AllRewards = Array.from(((Core.EnsureLoad(7401).Rewards || []).map((i => i.Name))).Concat((Core.EnsureLoad(7403).Rewards || []).map((i => i.Name))).Concat((Core.EnsureLoad(7405).Rewards || []).map((i => i.Name))) || []);
    if (Core.CheckInventory(AllRewards, false)) {
      return;
    }
    this.F13.Splatterwar();
    Bot.Drops.Add(AllRewards);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(7401, 7403, 7405);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(AllRewards, false))) {
      Core.KillMonster("splatterwarshrade", "r3", "Right", "*", false);
    }
    Core.JumpWait();
    Core.ToBank(AllRewards);
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheLostKnightAndBackupBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
