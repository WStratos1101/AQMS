// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/SoulForgeHammer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var SoulForgeHammer = globalThis.SoulForgeHammer = class SoulForgeHammer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Legion.SoulForgeHammer();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SoulForgeHammer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
