// Transpiled by AQMS Roslyn AST Transpiler from Story/LordsofChaos/05Wolfwing(Darkovia).cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var SagaDarkovia = globalThis.SagaDarkovia = class SagaDarkovia {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.LOC.Wolfwing();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SagaDarkovia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
