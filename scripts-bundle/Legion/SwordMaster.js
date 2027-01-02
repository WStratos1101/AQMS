// Transpiled by AQMS Roslyn AST Transpiler from Legion/SwordMaster.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var SwordMaster = globalThis.SwordMaster = class SwordMaster {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSwordMaster();
    Core.SetOptions(false);
  }
  GetSwordMaster(rankUpClass = true) {
    if (Core.CheckInventory("SwordMaster")) {
      return;
    }
    this.Legion.FarmLegionToken(2000);
    Core.BuyItem("underworld", 238, "SwordMaster", 1);
    if (rankUpClass) {
      this.Adv.EnhanceItem("SwordMaster", EnhancementType.Lucky);
      this.Adv.RankUpClass("SwordMaster");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SwordMaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
