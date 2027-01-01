// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/AvatarOfDeathsScythe.cs

var AvatarOfDeathsScythe = globalThis.AvatarOfDeathsScythe = class AvatarOfDeathsScythe {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAoDS();
    Core.SetOptions(false);
  }
  GetAoDS() {
    if (Core.CheckInventory("Avatar Of Death\u0027s Scythe")) {
      return;
    }
    Core.AddDrop("Avatar Of Death\u0027s Scythe");
    Core.EnsureAccept(4511);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("lostruins", "Underworld Hound", "Energy of Death", 500, false);
    Core.EnsureComplete(4511);
    Bot.Wait.ForPickup("Avatar Of Death\u0027s Scythe");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AvatarOfDeathsScythe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
