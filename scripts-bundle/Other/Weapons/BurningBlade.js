// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/BurningBlade.cs

var BurningBlade = globalThis.BurningBlade = class BurningBlade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBurningBlade();
    Core.SetOptions(false);
  }
  GetBurningBlade() {
    if (Core.CheckInventory(31058)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("lostruinswar", "r7", "Left", "Diabolical Warlord", "Burning Blade", false, true);
    Bot.Wait.ForPickup("Burning Blade");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BurningBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
