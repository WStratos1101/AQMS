// Transpiled by AQMS Roslyn AST Transpiler from Story/ThroneofDarkness/07aStranger(AntiqueShop).cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var AntiqueShop = globalThis.AntiqueShop = class AntiqueShop {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.TOD.AntiqueShop();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AntiqueShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
