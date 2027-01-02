// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/15Eldritchbattletown.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var Eldritchbattletown = globalThis.Eldritchbattletown = class Eldritchbattletown {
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
    this.CoreMogloween.Eldritchbattletown();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Eldritchbattletown();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
