// Transpiled by AQMS Roslyn AST Transpiler from Story/SunSetSaga/00DoAll.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");
if (typeof Include === "function") Include("Story/SunSetSaga/CoreSunSet.js");

var DoAllSunSet = globalThis.DoAllSunSet = class DoAllSunSet {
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
    this.CSS.DoAll();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllSunSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
