// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/LuckyDay/FaerieCourtREP.cs
if (typeof Include === "function") Include("CoreFarms.js");

var FaerieCourtREP = globalThis.FaerieCourtREP = class FaerieCourtREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Farm.FaerieCourtREP();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FaerieCourtREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
