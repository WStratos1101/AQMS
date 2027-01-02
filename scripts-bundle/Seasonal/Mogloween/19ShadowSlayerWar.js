// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/19ShadowSlayerWar.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var ShadowSlayerWar = globalThis.ShadowSlayerWar = class ShadowSlayerWar {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    if (!Core.isCompletedBefore(10905)) {
      this.CoreMogloween.BirgittaMogloween();
    }
    this.CoreMogloween.ShadowSlayerWar();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowSlayerWar();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
