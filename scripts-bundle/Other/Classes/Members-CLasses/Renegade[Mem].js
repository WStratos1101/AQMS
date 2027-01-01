// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Members-CLasses/Renegade[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Renegade = globalThis.Renegade = class Renegade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Getclass();
    Core.SetOptions(false);
  }
  Getclass(rankUpClass = true) {
    if ((Core.CheckInventory(410, false) || !Core.IsMember)) {
      return;
    }
    if (!Core.CheckInventory(15652)) {
      this.Adv.BuyItem("trainers", 172, 15652);
    }
    this.Adv.RankUpClass("Rogue");
    this.Adv.BuyItem("trainers", 173, 410);
    if (rankUpClass) {
      this.Adv.RankUpClass("Renegade");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Renegade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
