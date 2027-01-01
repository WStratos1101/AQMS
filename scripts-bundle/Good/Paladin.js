// Transpiled by AQMS Roslyn AST Transpiler from Good/Paladin.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Paladin = globalThis.Paladin = class Paladin {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetPaladin();
    Core.SetOptions(false);
  }
  GetPaladin(rankUpClass = true) {
    if ((Core.CheckInventory("Paladin") || !Core.IsMember)) {
      return;
    }
    Core.BuyItem("necropolis", 26, "Warrior");
    Core.BuyItem("necropolis", 26, "Healer");
    this.Adv.RankUpClass("Warrior");
    this.Adv.RankUpClass("Healer");
    this.Farm.GoodREP(5);
    Core.BuyItem("necropolis", 26, "Paladin");
    if (rankUpClass) {
      this.Adv.RankUpClass("Paladin");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Paladin();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
