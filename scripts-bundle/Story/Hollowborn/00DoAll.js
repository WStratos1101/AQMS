// Transpiled by AQMS Roslyn AST Transpiler from Story/Hollowborn/00DoAll.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");

var DoAllHB = globalThis.DoAllHB = class DoAllHB {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get HB() { return __singleton("CoreHollowbornStory"); }
  set HB(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HB.DoAll();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllHB();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
