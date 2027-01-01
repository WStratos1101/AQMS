// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/LegionBonfire.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var LegionBonfire = globalThis.LegionBonfire = class LegionBonfire {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLegionBonfire();
    Core.SetOptions(false);
  }
  GetLegionBonfire() {
    if (Bot.House.Contains("Legion Bonfire")) {
      return;
    }
    this.Legion.FarmLegionToken(10000);
    this.Adv.BuyItem("underworld", 1985, "Legion Bonfire");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionBonfire();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
