// Transpiled by AQMS Roslyn AST Transpiler from Story/7DeadlyDragons/03Greed.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");

var Greed = globalThis.Greed = class Greed {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DD.Greed();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Greed();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
