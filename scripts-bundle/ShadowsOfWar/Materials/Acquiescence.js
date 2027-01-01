// Transpiled by AQMS Roslyn AST Transpiler from ShadowsOfWar/Materials/Acquiescence.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("ShadowsOfWar/CoreSoWMats.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var Acquiescence = globalThis.Acquiescence = class Acquiescence {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get SOWM() { return __singleton("CoreSoWMats"); }
  set SOWM(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Acquiescence"));
    Core.SetOptions();
    this.SOWM.Acquiescence();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Acquiescence();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
