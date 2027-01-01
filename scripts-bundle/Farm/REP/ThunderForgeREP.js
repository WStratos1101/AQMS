// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/ThunderForgeREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var ThunderForgeREP = globalThis.ThunderForgeREP = class ThunderForgeREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoRep();
    Core.SetOptions(false);
  }
  DoRep() {
    this.LOC.Lionfang();
    this.Farm.ThunderForgeREP();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThunderForgeREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
