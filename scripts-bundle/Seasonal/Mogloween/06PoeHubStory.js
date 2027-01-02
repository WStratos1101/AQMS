// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/06PoeHubStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var PoeHub = globalThis.PoeHub = class PoeHub {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreMogloween.PoeHub();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PoeHub();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
