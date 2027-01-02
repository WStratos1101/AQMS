// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/ShadowofDoom/04ShadowDuat.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/ShadowofDoom/CoreShadowofDoom.js");

var ShadowDuat = globalThis.ShadowDuat = class ShadowDuat {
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
    this.CoreSoD.ShadowDuat();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowDuat();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
