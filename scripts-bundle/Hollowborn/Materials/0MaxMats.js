// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/Materials/0MaxMats.cs
if (typeof Include === "function") Include("Hollowborn/Materials/VindicatorBadge.js");
if (typeof Include === "function") Include("Hollowborn/Materials/DeathsPower.js");
if (typeof Include === "function") Include("Hollowborn/Materials/GraceOrb.js");
if (typeof Include === "function") Include("Hollowborn/Materials/GramielsEmblem.js");
if (typeof Include === "function") Include("Hollowborn/Materials/VindicatorCrest.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");

var MaxHollowbornVindicatorMats = globalThis.MaxHollowbornVindicatorMats = class MaxHollowbornVindicatorMats {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get VB() { return __singleton("VindicatorBadge"); }
  set VB(_v) {}
  get DP() { return __singleton("DeathsPower"); }
  set DP(_v) {}
  get GO() { return __singleton("GraceOrb"); }
  set GO(_v) {}
  get GE() { return __singleton("GramielsEmblem"); }
  set GE(_v) {}
  get VC() { return __singleton("VindicatorCrest"); }
  set VC(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetMax();
    Core.SetOptions(false);
  }
  GetMax() {
    this.HS.GetYaSoulsHeeeere();
    this.DP.GetDP();
    this.GO.GetGraceOrb();
    this.GE.GetGramielsEmblem();
    this.VC.GetVindicatorCrest();
    this.VB.GetVindicatorBadge();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MaxHollowbornVindicatorMats();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
