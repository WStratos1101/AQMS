// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/PumpkinLord(Class).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var PumpkinLord = globalThis.PumpkinLord = class PumpkinLord {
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
    this.GetClass(true);
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = false) {
    if ((!Core.isSeasonalMapActive("mogloween") || Core.CheckInventory("Pumpkin Lord", false))) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("mogloween", "Great Pumpkin King", "Pumpkin Lord", false);
    if (rankUpClass) {
      this.Adv.RankUpClass("Pumpkin Lord");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PumpkinLord();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
