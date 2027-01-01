// Transpiled by AQMS Roslyn AST Transpiler from Story/MemetsRealm/7ZorbasPalace.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/MemetsRealm/CoreMemet.js");

var ZorbasPalace = globalThis.ZorbasPalace = class ZorbasPalace {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Memet() { return __singleton("MemetsRealm"); }
  set Memet(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Memet.ZorbasPalace();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ZorbasPalace();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
