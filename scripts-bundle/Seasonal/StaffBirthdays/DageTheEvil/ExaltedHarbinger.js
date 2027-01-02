// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/ExaltedHarbinger.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/CoreDageBirthday.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/DarkBirthdayTokenMerge.js");

var ExaltedHarbinger = globalThis.ExaltedHarbinger = class ExaltedHarbinger {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DBTM() { return __singleton("DarkBirthdayTokenMerge"); }
  set DBTM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetEH();
    Core.SetOptions(false);
  }
  GetEH(rankUpClass = true) {
    if ((Core.CheckInventory("Exalted Harbinger") || !Core.isSeasonalMapActive("darkbirthday"))) {
      Core.Logger("You already own Exalted Harbinger or the map is unavailable.");
      if (rankUpClass) {
        this.Adv.RankUpClass("Exalted Harbinger");
      }
      return;
    }
    this.DBTM.BuyAllMerge("Exalted Harbinger");
    if (rankUpClass) {
      this.Adv.RankUpClass("Exalted Harbinger");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ExaltedHarbinger();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
