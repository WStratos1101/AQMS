// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Members-CLasses/BloodTitan[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Other/MergeShops/BloodTitanMerge[mem].js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/TitanAttack.js");

var BloodTitan = globalThis.BloodTitan = class BloodTitan {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BTM() { return __singleton("BloodTitanMerge"); }
  set BTM(_v) {}
  get Tas() { return __singleton("TitanAttackStory"); }
  set Tas(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Getclass();
    Core.SetOptions(false);
  }
  Getclass(rankUpClass = true) {
    if (Core.CheckInventory(16641, false)) {
      return;
    }
    this.Tas.DoAll();
    this.BTM.BuyAllMerge("Blood Titan");
    if (rankUpClass) {
      this.Adv.RankUpClass("Blood Titan");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodTitan();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
