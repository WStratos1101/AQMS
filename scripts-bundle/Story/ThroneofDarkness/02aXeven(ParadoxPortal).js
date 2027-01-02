// Transpiled by AQMS Roslyn AST Transpiler from Story/ThroneofDarkness/02aXeven(ParadoxPortal).cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var ParadoxPortal = globalThis.ParadoxPortal = class ParadoxPortal {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.TOD.ParadoxPortal();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ParadoxPortal();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
