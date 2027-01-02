// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/DualChainSawKatanas.cs
if (typeof Include === "function") Include("CoreFarms.js");

var DualChainSawKatanas = globalThis.DualChainSawKatanas = class DualChainSawKatanas {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetWep();
    Core.SetOptions(false);
  }
  GetWep() {
    if (Core.CheckInventory("Dual Chainsaw Katanas", false)) {
      return;
    }
    Core.EnsureAccept(8670);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("darkoviahorde", "r8", "Right", "Zombie", "Zombie Defeated", 100);
    Core.EnsureComplete(8670);
    Core.JumpWait();
    Core.Sleep();
    Core.SetAchievement(10);
    Core.Sleep();
    Core.BuyItem("Darkoviahorde", 1171, "Dual Chainsaw Katanas");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DualChainSawKatanas();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
