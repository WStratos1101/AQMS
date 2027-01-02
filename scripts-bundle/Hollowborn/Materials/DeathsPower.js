// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/Materials/DeathsPower.cs

var DeathsPower = globalThis.DeathsPower = class DeathsPower {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  GetMax() {
    let quest = Bot.Quests.EnsureLoad(10299);
    if ((quest == null)) {
      return 1;
    }
    let req = ((quest.Requirements || []).find((r => (r.Name === "Death\u0027s Power"))) ?? null);
    return ((req?.MaxStack) ?? 1);
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDP(this.GetMax());
    Core.SetOptions(false);
  }
  GetDP(quant = null) {
    let DPQuant = (quant ?? this.GetMax());
    if (Core.CheckInventory("Death\u0027s Power", DPQuant)) {
      return;
    }
    Core.EnsureAccept(10299);
    Core.AddDrop("Death\u0027s Power");
    Core.FarmingLogger("Death\u0027s Power", DPQuant);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("shadowattack", "Boss", "Left", "Death", "Death\u0027s Power", DPQuant, false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeathsPower();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
