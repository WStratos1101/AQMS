// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/SoleBloodBladeEmpowered.cs
if (typeof Include === "function") Include("Nation/CoreNation.js");

var SoleBloodBladeEmpowered = globalThis.SoleBloodBladeEmpowered = class SoleBloodBladeEmpowered {
  constructor() {
    this.OptionsStorage = "SoleBloodBladeEmpowered";
    this.DontPreconfigure = true;
    this.Options = [({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSoleBloodletter();
    if (Bot.Config.Get("EmpoweredVersion")) {
      this.GetEmpoweredSoleBloodletter();
    }
    Core.SetOptions(false);
  }
  GetSoleBloodletter() {
    if (Core.CheckInventory("Sole Bloodletter of Nulgath")) {
      return;
    }
    if (!Core.CheckInventory("Bloodletter of Nulgath")) {
      Core.Logger("Bloodletter of Nulgath is required to accept Sole Blood Blade.");
      return;
    }
    Core.AddDrop("The Secret 1", "Sole Bloodletter of Nulgath");
    Core.EnsureAccept(10021);
    Core.HuntMonster("willowcreek", "Hidden Spy", "The Secret 1", false);
    Core.EnsureComplete(10021);
    Bot.Wait.ForPickup("Sole Bloodletter of Nulgath");
  }
  GetEmpoweredSoleBloodletter() {
    if (Core.CheckInventory("Empowered Sole Bloodletter")) {
      return;
    }
    if (!Core.CheckInventory("Sole Bloodletter of Nulgath")) {
      Core.Logger("Sole Bloodletter of Nulgath is required to accept Sole Empowered Blood Blade.");
      return;
    }
    if ((Bot.Player.Level() < 95)) {
      Core.Logger("Level 95 is required to accept Sole Empowered Blood Blade.");
      return;
    }
    if (!Core.CheckInventory("Nulgath Insignia", 25)) {
      Core.Logger("25 Nulgath Insignias are required to complete Sole Empowered Blood Blade.");
      return;
    }
    Core.AddDrop("The Secret 1", "Empowered Sole Bloodletter");
    Core.EnsureAccept(10022);
    this.Nation.FarmTaintedGem(350);
    this.Nation.FarmDarkCrystalShard(200);
    this.Nation.FarmDiamondofNulgath(500);
    this.Nation.FarmVoucher(false, true);
    Core.HuntMonster("willowcreek", "Hidden Spy", "The Secret 1", false);
    Core.EnsureComplete(10022);
    Bot.Wait.ForPickup("Empowered Sole Bloodletter");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SoleBloodBladeEmpowered();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
