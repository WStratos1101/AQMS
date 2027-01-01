// Transpiled by AQMS Roslyn AST Transpiler from Story/7DeadlyDragons/06Envy.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");

var Envy = globalThis.Envy = class Envy {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DD.Envy();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Envy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
