// Transpiled by AQMS Roslyn AST Transpiler from Story/Oasis/03CrulonWed.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");

var CrulonWed = globalThis.CrulonWed = class CrulonWed {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get COA() { return __singleton("CoreOasis"); }
  set COA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.COA.CrulonWed();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CrulonWed();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
