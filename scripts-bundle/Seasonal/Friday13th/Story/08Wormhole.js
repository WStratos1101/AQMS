// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/Story/08Wormhole.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/Story/CoreFriday13th.js");

var Wormhole = globalThis.Wormhole = class Wormhole {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreFriday13th() { return __singleton("CoreFriday13th"); }
  set CoreFriday13th(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreFriday13th.Wormhole();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Wormhole();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
