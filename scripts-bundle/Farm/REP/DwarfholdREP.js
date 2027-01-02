// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/DwarfholdREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DwarfholdREP = globalThis.DwarfholdREP = class DwarfholdREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Farm.DwarfholdREP();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DwarfholdREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
