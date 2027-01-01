// Transpiled by AQMS Roslyn AST Transpiler from Story/7DeadlyDragons/01Gluttony.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");

var Gluttony = globalThis.Gluttony = class Gluttony {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DD.Gluttony();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Gluttony();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
