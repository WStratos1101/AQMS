// Transpiled by AQMS Roslyn AST Transpiler from Other/SanctifiedArbiter.cs
if (typeof Include === "function") Include("CoreFarms.js");

var SanctifiedArbiter = globalThis.SanctifiedArbiter = class SanctifiedArbiter {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let RewardOptions = Core.EnsureLoad(8114).Rewards;
    let RewardsList = [];
    let RewardList = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    let Rewards = Array.from(RewardList || []);
    if (Core.CheckInventory(Rewards)) {
      return;
    }
    for (let i = 0; (i < Rewards.length); i++) {
      if (!Core.CheckInventory(Rewards[i])) {
        Core.Logger(`Getting "${Rewards[i]}"`);
        Core.EnsureAccept(8114);
        Core.EquipClass(ClassType.Farm);
        this.Farm.BattleUnderB("Bone Dust", 500);
        Core.HuntMonster("Doomwood", "Doomwood Ectomancer", "Raw Essence of the Undead", 10);
        Core.EnsureCompleteChoose(8114, [Rewards[i]]);
      }
      Core.ToBank(Rewards[i]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SanctifiedArbiter();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
