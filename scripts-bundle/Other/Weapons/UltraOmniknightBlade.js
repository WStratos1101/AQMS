// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/UltraOmniknightBlade.cs

var UltraOmniKnightBlade = globalThis.UltraOmniKnightBlade = class UltraOmniKnightBlade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.FreeRare();
    Core.SetOptions(false);
  }
  FreeRare() {
    if (Core.CheckInventory("Ultra OmniKnight Blade")) {
      return;
    }
    Core.AddDrop("Legend of Vordred");
    Core.EnsureAccept(4565);
    Core.HuntMonster("vordredboss", "Vordred", "Vordred\u0027s Skull");
    Core.EnsureComplete(4565);
    Core.BuyItem("battleon", 1163, "Ultra OmniKnight Blade");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraOmniKnightBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
