// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/LanceOfTime.cs

var LanceOfTime = globalThis.LanceOfTime = class LanceOfTime {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLoT();
    Core.SetOptions(false);
  }
  GetLoT() {
    if (Core.CheckInventory("Lance of Time")) {
      return;
    }
    Core.AddDrop("Lance of Time");
    Core.EnsureAccept(4512);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("celestialrealm", "Infernal Imp", "Captured Time", 500, false);
    Core.EnsureComplete(4512);
    Bot.Wait.ForPickup("Lance of Time");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LanceOfTime();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
