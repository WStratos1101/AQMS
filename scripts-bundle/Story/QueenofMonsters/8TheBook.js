// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/8TheBook.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQoM.js");

var TheBook = globalThis.TheBook = class TheBook {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get QOM() { return __singleton("CoreQOM"); }
  set QOM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.QOM.TheBook();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheBook();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
