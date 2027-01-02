// Transpiled by AQMS Roslyn AST Transpiler from Dailies/ReadTheDesignNotes.cs
if (typeof Include === "function") Include("CoreDailies.js");

var DesignNotes = globalThis.DesignNotes = class DesignNotes {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Daily.DesignNotes();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DesignNotes();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
