// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/SpellRaiser[Mem].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/Story/CoreFriday13th.js");

var SpellRaiser = globalThis.SpellRaiser = class SpellRaiser {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get F13() { return __singleton("CoreFriday13th"); }
  set F13(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let AllRewards = Array.from((Core.EnsureLoad(7400).Rewards || []).map((i => i.Name)).Concat((Core.EnsureLoad(7402).Rewards || []).map((i => i.Name))).Concat((Core.EnsureLoad(7404).Rewards || []).map((i => i.Name))) || []);
    if (Core.CheckInventory(AllRewards, false)) {
      return;
    }
    this.F13.Splatterwar();
    Bot.Drops.Add(AllRewards);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(7400, 7402, 7404);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(AllRewards, false))) {
      Core.KillMonster("splatterwardage", "r4", "Left", "*", false);
    }
    Core.JumpWait();
    Core.ToBank(AllRewards);
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SpellRaiser();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
