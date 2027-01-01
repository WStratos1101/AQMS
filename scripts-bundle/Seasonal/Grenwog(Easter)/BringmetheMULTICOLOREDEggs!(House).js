// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/BringmetheMULTICOLOREDEggs!(House).cs

var EasterEggHouse = globalThis.EasterEggHouse = class EasterEggHouse {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetMulticoloredEggs();
    Core.SetOptions(false);
  }
  GetMulticoloredEggs() {
    if (Bot.House.Contains("Easter Egg House")) {
      Core.Logger("You already own this house, stopping bot.");
      return;
    }
    Core.AddDrop("Multicolored Grenwog Egg");
    Core.EnsureAccept(5788);
    Core.HuntMonster("DarkoviaGrave", "Rainbow Chick", "Rainbow Chick");
    Core.GetMapItem(5226, 20, "DarkoviaGrave");
    Core.EnsureCompleteChoose(5788);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EasterEggHouse();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
