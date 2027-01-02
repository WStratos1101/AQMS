// Transpiled by AQMS Roslyn AST Transpiler from ShadowsOfWar/Materials/Willpower.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("ShadowsOfWar/CoreSoWMats.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var Willpower = globalThis.Willpower = class Willpower {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get SOWM() { return __singleton("CoreSoWMats"); }
  set SOWM(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Willpower"));
    Core.SetOptions();
    this.SOWM.Willpower();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Willpower();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
