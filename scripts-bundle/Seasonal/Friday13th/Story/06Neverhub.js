// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/Story/06Neverhub.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/Story/CoreFriday13th.js");

var Neverhub = globalThis.Neverhub = class Neverhub {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreFriday13th() { return __singleton("CoreFriday13th"); }
  set CoreFriday13th(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreFriday13th.Neverhub();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Neverhub();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
