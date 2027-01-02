// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/LuckyDay/EvolvedLeprechaun.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/LuckyDay/LuckyDayShamrockFairMerge.js");
if (typeof Include === "function") Include("CoreDailies.js");

var EvolvedLeprechaun = globalThis.EvolvedLeprechaun = class EvolvedLeprechaun {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LDSFM() { return __singleton("LuckyDayShamrockFairMerge"); }
  set LDSFM(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if (((Core.CheckInventory("Evolved Leprechaun") || (Core.CheckInventory("Evolved Leprechaun") && !this.Daily.CheckDailyv2((Core.CheckInventory(971) ? 1761 : 1759)))) || !Core.isSeasonalMapActive("luck"))) {
      Core.Logger((Core.CheckInventory("Evolved Leprechaun") ? "You already own Evolved Leprechaun class." : "This class is only available during the Good Luck Day event."));
      return;
    }
    this.LDSFM.BuyAllMerge("Evolved Leprechaun");
    if (rankUpClass) {
      this.Adv.RankUpClass("Evolved Leprechaun");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvolvedLeprechaun();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
