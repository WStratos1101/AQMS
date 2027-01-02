// Transpiled by AQMS Roslyn AST Transpiler from Story/MemetsRealm/5DreamMaster.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/MemetsRealm/CoreMemet.js");

var DreamMaster = globalThis.DreamMaster = class DreamMaster {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Memet() { return __singleton("MemetsRealm"); }
  set Memet(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Memet.DreamMaster();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DreamMaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
