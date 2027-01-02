// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/DarkToken.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/Legion/WorldSoul.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DarkToken = globalThis.DarkToken = class DarkToken {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get WS() { return __singleton("WorldSoul"); }
  set WS(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FarmDarkToken();
    Core.SetOptions(false);
  }
  FarmDarkToken() {
    this.WS.WorldSoulQuests();
    this.Legion.DarkToken();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkToken();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
