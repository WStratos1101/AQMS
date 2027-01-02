// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/YulgathsInn.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var YulgathsInn = globalThis.YulgathsInn = class YulgathsInn {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GettInn();
    Core.SetOptions(false);
  }
  GettInn() {
    if (Core.CheckInventory("Yulgath\u0027s Inn")) {
      return;
    }
    if (!Core.CheckInventory("Yulgath\u0027s Hut")) {
      Core.AddDrop("Yulgath\u0027s Hut");
      Core.Logger(`Hunting Fiend Champion for Yulgath's Hut, (0/1) [Temp = False]`);
      while (!Core.CheckInventory("Yulgath\u0027s Hut")) {
        Core.HuntMonster("originul", "Fiend Champion", false);
      }
    }
    this.Nation.FarmUni10(400);
    this.Nation.FarmTaintedGem(200);
    this.Nation.FarmDarkCrystalShard(250);
    this.Nation.FarmDiamondofNulgath(200);
    this.Nation.FarmUni13(1);
    this.Nation.FarmVoucher(false);
    Core.BuyItem("archportal", 1211, "Yulgath\u0027s Inn");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YulgathsInn();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
