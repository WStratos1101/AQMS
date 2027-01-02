// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/TrollSpellsmith.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var TrollSpellsmith = globalThis.TrollSpellsmith = class TrollSpellsmith {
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
    this.GetTS();
    Core.SetOptions(false);
  }
  GetTS(rankUpClass = true) {
    if (Core.CheckInventory("Troll Spellsmith")) {
      return;
    }
    this.Adv.BuyItem("bloodtusk", 306, "Troll Spellsmith");
    if (rankUpClass) {
      this.Adv.RankUpClass("Troll Spellsmith");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TrollSpellsmith();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
