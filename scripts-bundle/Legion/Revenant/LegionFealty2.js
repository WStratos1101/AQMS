// Transpiled by AQMS Roslyn AST Transpiler from Legion/Revenant/LegionFealty2.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Legion/InfiniteLegionDarkCaster.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");

var LegionFealty2 = globalThis.LegionFealty2 = class LegionFealty2 {
  constructor() {
    this.Core = Core;
  }
  get LR() { return __singleton("CoreLR"); }
  set LR(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.LR.ConquestWreath();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionFealty2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
