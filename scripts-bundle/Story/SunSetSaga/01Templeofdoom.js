// Transpiled by AQMS Roslyn AST Transpiler from Story/SunSetSaga/01Templeofdoom.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/SunSetSaga/CoreSunSet.js");

var Templeofdoom = globalThis.Templeofdoom = class Templeofdoom {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CSS() { return __singleton("CoreSunSet"); }
  set CSS(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CSS.TempleofDoom();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Templeofdoom();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
