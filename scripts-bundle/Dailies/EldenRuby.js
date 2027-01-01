// Transpiled by AQMS Roslyn AST Transpiler from Dailies/EldenRuby.cs
if (typeof Include === "function") Include("CoreDailies.js");

var EldenRuby = globalThis.EldenRuby = class EldenRuby {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Daily.EldenRuby();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EldenRuby();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
