// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/20Walpurgisnacht.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var Walpurgisnacht = globalThis.Walpurgisnacht = class Walpurgisnacht {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    if (!Core.isCompletedBefore(10905)) {
      this.CoreMogloween.BirgittaMogloween();
    }
    if (!Core.isCompletedBefore(10916)) {
      this.CoreMogloween.ShadowSlayerWar();
    }
    this.CoreMogloween.Walpurgisnacht();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Walpurgisnacht();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
