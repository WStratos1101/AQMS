// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/ShadowofDoom/01ShadowBattleon.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/ShadowofDoom/CoreShadowofDoom.js");

var Shadowbattleon = globalThis.Shadowbattleon = class Shadowbattleon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CoreSoD() { return __singleton("CoreShadowofDoom"); }
  set CoreSoD(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CoreSoD.ShadowBattleon();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Shadowbattleon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
