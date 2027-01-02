// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/GuardianOfSpiritsBlade.cs

var GuardianOfSpiritsBlade = globalThis.GuardianOfSpiritsBlade = class GuardianOfSpiritsBlade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGoSB();
    Core.SetOptions(false);
  }
  GetGoSB() {
    if (Core.CheckInventory("Guardian of Spirits\u0027 Blade")) {
      return;
    }
    Core.AddDrop("Guardian of Spirits\u0027 Blade");
    Core.EnsureAccept(4510);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("celestialrealm", "Fallen Knight", "Trapped Spirits", 500, false);
    Core.EnsureComplete(4510);
    Bot.Wait.ForPickup("Guardian of Spirits\u0027 Blade");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GuardianOfSpiritsBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
