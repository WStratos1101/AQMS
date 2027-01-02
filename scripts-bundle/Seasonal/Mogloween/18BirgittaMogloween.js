// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/18BirgittaMogloween.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var BirgittaMogloween = globalThis.BirgittaMogloween = class BirgittaMogloween {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreMogloween.BirgittaMogloween();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BirgittaMogloween();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
