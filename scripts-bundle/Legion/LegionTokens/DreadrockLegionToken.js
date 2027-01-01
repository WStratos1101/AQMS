// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionTokens/DreadrockLegionToken.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DreadrockLegionToken = globalThis.DreadrockLegionToken = class DreadrockLegionToken {
  constructor() {
    this.Core = Core;
  }
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Legion.LTDreadrock();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DreadrockLegionToken();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
