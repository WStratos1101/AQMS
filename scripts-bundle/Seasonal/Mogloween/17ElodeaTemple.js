// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/17ElodeaTemple.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var ElodeaTemple = globalThis.ElodeaTemple = class ElodeaTemple {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreMogloween.ElodeaTemple();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ElodeaTemple();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
