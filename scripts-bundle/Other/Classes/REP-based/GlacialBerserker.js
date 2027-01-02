// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/GlacialBerserker.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");

var GlacialBerserker = globalThis.GlacialBerserker = class GlacialBerserker {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Glacera() { return __singleton("GlaceraStory"); }
  set Glacera(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGB();
    Core.SetOptions(false);
  }
  GetGB(rankUpClass = true) {
    if (Core.CheckInventory("Glacial Berserker")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Glacial Berserker");
      }
      return;
    }
    this.Glacera.DoAll();
    this.Farm.GlaceraREP();
    if (!Core.CheckInventory([38049, 38084], true)) {
      this.Adv.BuyItem("icewindpass", 1339, "Glacial Berserker", 22266);
    }
    if (rankUpClass) {
      this.Adv.RankUpClass("Glacial Berserker");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GlacialBerserker();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
