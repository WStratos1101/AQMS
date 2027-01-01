// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/ArcadiaMerge(PaintedButterfly).cs

var FarmPaintedButterfly = globalThis.FarmPaintedButterfly = class FarmPaintedButterfly {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.PaintedButterfly();
    Core.SetOptions(false);
  }
  PaintedButterfly() {
    if (!Core.isSeasonalMapActive("arcadia")) {
      return;
    }
    Core.AddDrop("Painted Butterfly");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Painted Butterfly", 300))) {
      Core.EnsureAccept(8520);
      Core.HuntMonster("arcadia", "Agape", "Agape Petal", 1);
      Core.HuntMonster("arcadia", "Spirit Butterfly", "Paper Butterfly Wings", 8);
      Core.HuntMonster("arcadia", "Lightguard Wraith", "Armor Paint Residue", 8);
      Core.EnsureComplete(8520);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FarmPaintedButterfly();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
