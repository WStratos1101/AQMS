// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/BringmethePINKEggs!(Cape).cs

var TheEggcubator = globalThis.TheEggcubator = class TheEggcubator {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetPINKEggs();
    Core.SetOptions(false);
  }
  GetPINKEggs() {
    if (Core.CheckInventory("The Eggcubator")) {
      Core.Logger("You already own this item, Stopping Bot.");
      return;
    }
    Core.EnsureAccept(5784);
    Core.HuntMonster("Mythsong", "Pink Chick", "Pink Chick");
    Core.GetMapItem(5222, 2, "Mythsong");
    Core.EnsureCompleteChoose(5784);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheEggcubator();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
