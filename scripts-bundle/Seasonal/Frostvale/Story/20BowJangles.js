// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/Story/20BowJangles.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var BowJangles = globalThis.BowJangles = class BowJangles {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Frost() { return __singleton("CoreFrostvale"); }
  set Frost(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Frost.BowJangles();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BowJangles();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
