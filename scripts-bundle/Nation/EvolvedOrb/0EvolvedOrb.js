// Transpiled by AQMS Roslyn AST Transpiler from Nation/EvolvedOrb/0EvolvedOrb.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/EvolvedOrb/EvolvedBloodOrb.js");
if (typeof Include === "function") Include("Nation/EvolvedOrb/EvolvedHexOrb.js");
if (typeof Include === "function") Include("Nation/EvolvedOrb/EvolvedShadowOrb[Mem].js");
if (typeof Include === "function") Include("Nation/EvolvedOrb/EvolvedShadowOrbItems[Mem].js");
if (typeof Include === "function") Include("Other/Classes/REP-based/Bard.js");
if (typeof Include === "function") Include("Other/MergeShops/BattleConGearMerge.js");
if (typeof Include === "function") Include("Other/Various/Potions.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var EvolvedOrb = globalThis.EvolvedOrb = class EvolvedOrb {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get EBO() { return __singleton("EvolvedBloodOrb"); }
  set EBO(_v) {}
  get EHO() { return __singleton("EvolvedHexOrb"); }
  set EHO(_v) {}
  get ESO() { return __singleton("EvolvedShadowOrb"); }
  set ESO(_v) {}
  get ESOItems() { return __singleton("EvolvedShadowOrbItems"); }
  set ESOItems(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoBoth();
    Core.SetOptions(false);
  }
  DoBoth() {
    this.GetAllOrb();
    this.GetAllItems();
  }
  GetAllOrb() {
    this.EBO.GetEvolvedBloodOrb();
    this.EHO.GetEvolvedHexOrb();
    this.ESO.GetEvolvedShadowOrb();
    Core.Logger(`Done, you have the balls`);
  }
  GetAllItems() {
    this.ESOItems.GetItems();
    Core.Logger(`Done, you have hatched the balls`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvolvedOrb();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
