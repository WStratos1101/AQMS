// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionTokens/0BestAvailableLegionTokens.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BestAvailableLegionTokens = globalThis.BestAvailableLegionTokens = class BestAvailableLegionTokens {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Legion.FarmLegionToken();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BestAvailableLegionTokens();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
