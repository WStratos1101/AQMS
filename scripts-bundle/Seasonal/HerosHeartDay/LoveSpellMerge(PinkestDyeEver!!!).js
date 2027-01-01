// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/LoveSpellMerge(PinkestDyeEver!!!).cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HerosHeartDay/LoveSpellStory.js");

var PinkestDyeEver = globalThis.PinkestDyeEver = class PinkestDyeEver {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get LSS() { return __singleton("LoveSpell"); }
  set LSS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.PinkestDyeEverScript();
    Core.SetOptions(false);
  }
  PinkestDyeEverScript() {
    if (!Core.isSeasonalMapActive("lovespell")) {
      return;
    }
    if (Core.CheckInventory("Pinkest Dye Ever!!!", 200)) {
      Core.Logger("You already have 200 (Max Quantity) Pinkest Dye Ever!!!");
      return;
    }
    Core.AddDrop("Pinkest Dye Ever!!!");
    this.LSS.LoveSpellScript();
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Pinkest Dye Ever!!!", 200))) {
      Core.EnsureAccept(7935);
      Core.HuntMonster("lovespell", "Mood Slime", "Mood Slime Hearts", 10);
      Core.HuntMonster("lovespell", "Stolen Heart");
      Core.EnsureComplete(7935);
    }
    Core.Logger("You now have 200 (Max Quantity) Pinkest Dye Ever!!!");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PinkestDyeEver();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
