// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/HordeZombieSLAYER.cs

var HordeZombieSLAYER = globalThis.HordeZombieSLAYER = class HordeZombieSLAYER {
  constructor() {
    this.badge = "Zombie Slayer";
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Doing quest for ${this.badge} badge`);
    Core.EquipClass(ClassType.Farm);
    Core.EnsureAccept(8670);
    Core.KillMonster("darkoviahorde", "r8", "Right", "*", "Zombie Defeated", 100, false);
    Core.EnsureComplete(8670);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HordeZombieSLAYER();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
