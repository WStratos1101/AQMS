// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/BringmethePURPLEEggs!(Armor).cs

var SteampunkEggsplorer = globalThis.SteampunkEggsplorer = class SteampunkEggsplorer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetPurpleEggs();
    Core.SetOptions(false);
  }
  GetPurpleEggs() {
    if (Core.CheckInventory("Steampunk Eggsplorer")) {
      Core.Logger("You already own this item, Stopping Bot.");
      return;
    }
    Core.AddDrop("Purple Grenwog Egg");
    Core.EnsureAccept(5787);
    Core.HuntMonster("WaterStorm", "Purple Chick", "Purple Chick");
    Core.GetMapItem(5225, 10, "WaterStorm");
    Core.EnsureCompleteChoose(5787);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SteampunkEggsplorer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
