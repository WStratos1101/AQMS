// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/SkyeREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var Skye = globalThis.Skye = class Skye {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.AOR.SeaVoice();
    this.Farm.SkyeREP();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Skye();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
