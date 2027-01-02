// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/EmberseaREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/FireIsland/CoreFireIsland.js");

var EmberseaREP = globalThis.EmberseaREP = class EmberseaREP {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get FI() { return __singleton("CoreFireIsland"); }
  set FI(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FI.Feverfew();
    this.Farm.EmberseaREP();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EmberseaREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
