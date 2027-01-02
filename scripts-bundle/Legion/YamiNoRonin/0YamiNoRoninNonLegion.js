// Transpiled by AQMS Roslyn AST Transpiler from Legion/YamiNoRonin/0YamiNoRoninNonLegion.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Legion/SwordMaster.js");
if (typeof Include === "function") Include("Legion/YamiNoRonin/CoreYnR.js");

var YamiNoRoninNonLegion = globalThis.YamiNoRoninNonLegion = class YamiNoRoninNonLegion {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get YNR() { return __singleton("CoreYnR"); }
  set YNR(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.YNR.GetYnR();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YamiNoRoninNonLegion();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
