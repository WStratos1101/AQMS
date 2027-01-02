// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Dragonslayer.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Lair.js");

var Dragonslayer = globalThis.Dragonslayer = class Dragonslayer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Lair() { return __singleton("Lair"); }
  set Lair(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetDragonslayer();
    Core.SetOptions(false);
  }
  GetDragonslayer(rankUpClass = true) {
    if (Core.CheckInventory("Dragonslayer")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Dragonslayer");
      }
      return;
    }
    this.Lair.Galanoth();
    Core.BuyItem("lair", 38, "Dragonslayer");
    if (rankUpClass) {
      this.Adv.RankUpClass("Dragonslayer");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Dragonslayer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
