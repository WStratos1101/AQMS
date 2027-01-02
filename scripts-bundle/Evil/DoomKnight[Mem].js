// Transpiled by AQMS Roslyn AST Transpiler from Evil/DoomKnight[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DoomKnight = globalThis.DoomKnight = class DoomKnight {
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
    this.GetDoomKnight();
    Core.SetOptions(false);
  }
  GetDoomKnight(rankUpClass = true) {
    if (Core.CheckInventory("DoomKnight")) {
      return;
    }
    Core.BuyItem("necropolis", 26, "Warrior");
    Core.BuyItem("necropolis", 26, "Healer");
    this.Adv.RankUpClass("Warrior");
    this.Adv.RankUpClass("Healer");
    this.Farm.EvilREP(5);
    Core.BuyItem("shadowfall", 100, "DoomKnight", 6309);
    if (rankUpClass) {
      this.Adv.RankUpClass("DoomKnight");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomKnight();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
