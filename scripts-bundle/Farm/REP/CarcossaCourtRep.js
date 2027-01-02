// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/CarcossaCourtRep.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/SunSetSaga/CoreSunSet.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");

var CarcossaCourRep = globalThis.CarcossaCourRep = class CarcossaCourRep {
  constructor() {
    this.Core = Core;
  }
  get __TLSSC() { return __singleton("CoreSunSet"); }
  set __TLSSC(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get TLSSC() { return __singleton("CoreSunSet"); }
  set TLSSC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.TLSSC.DoAll();
    this.Farm.CarcossaCourtRep();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CarcossaCourRep();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
