// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/Story/03Saloonfront.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/Story/CoreFriday13th.js");

var Saloonfront = globalThis.Saloonfront = class Saloonfront {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreFriday13th() { return __singleton("CoreFriday13th"); }
  set CoreFriday13th(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreFriday13th.Saloonfront();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Saloonfront();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
