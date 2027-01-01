// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/Story/21GlaceTomb.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var GlaceTomb = globalThis.GlaceTomb = class GlaceTomb {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Frost() { return __singleton("CoreFrostvale"); }
  set Frost(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Frost.GlaceTomb();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GlaceTomb();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
