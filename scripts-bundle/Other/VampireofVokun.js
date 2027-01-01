// Transpiled by AQMS Roslyn AST Transpiler from Other/VampireofVokun.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var VampireofVokun = globalThis.VampireofVokun = class VampireofVokun {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetArmor();
    Core.SetOptions(false);
  }
  GetArmor() {
    if (Core.CheckInventory("Vampire of Vokun")) {
      return;
    }
    Core.AddDrop("Vampire of Vokun");
    Core.EnsureAccept(3761);
    if (!Core.CheckInventory("Burn It Down")) {
      if (!this.Daily.CheckDailyv2(187, "Burn It Down")) {
        Core.Logger("Daily unavailable.");
        return;
      }
      Core.EnsureAccept(187);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("portalundead", "Enter", "Spawn", "*", "Fire Gem");
      Core.EnsureComplete(187);
      Bot.Wait.ForPickup("Burn It Down");
    }
    Core.KillEscherion("Escherion\u0027s Robe");
    Core.EnsureComplete(3761);
    Bot.Wait.ForPickup("Vampire of Vokun");
    if (!Core.CheckInventory("Vampire of Vokun")) {
      Core.Logger("Vampire of Vokun didn\u0027t drop, try again tomorrow.");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VampireofVokun();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
