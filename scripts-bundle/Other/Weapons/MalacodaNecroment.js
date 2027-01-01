// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/MalacodaNecroment.cs

var MalacodaNecroment = globalThis.MalacodaNecroment = class MalacodaNecroment {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.FreeLegendary();
    Core.SetOptions(false);
  }
  FreeLegendary() {
    if (Core.CheckInventory("Malacoda Necroment")) {
      return;
    }
    Core.AddDrop("Malacoda Necroment");
    Core.EnsureAccept(3577);
    Core.HuntMonster("battleundera", "Lich", "Crystal of Reanimation");
    Core.EnsureComplete(3577, 24217);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MalacodaNecroment();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
