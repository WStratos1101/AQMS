// Transpiled by AQMS Roslyn AST Transpiler from Other/VampiricKnightAndBloodGuardian.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BloodMoon.js");

var VampiricKnightAndBloodGuardian = globalThis.VampiricKnightAndBloodGuardian = class VampiricKnightAndBloodGuardian {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get BloodMoon() { return __singleton("BloodMoon"); }
  set BloodMoon(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let AllRewards = Array.from(((Core.EnsureLoad(6068).Rewards || []).map((i => i.Name))).Concat((Core.EnsureLoad(6069).Rewards || []).map((i => i.Name))).Concat((Core.EnsureLoad(6070).Rewards || []).map((i => i.Name))) || []);
    if (Core.CheckInventory(AllRewards, false)) {
      return;
    }
    this.BloodMoon.BloodMoonSaga();
    Bot.Drops.Add(AllRewards);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(6068, 6069, 6070);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(AllRewards, false))) {
      Core.KillMonster("BloodWarVamp", "r5", "Left", "*", false);
    }
    Core.JumpWait();
    Core.ToBank(AllRewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VampiricKnightAndBloodGuardian();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
