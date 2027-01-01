// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ForgeGemStonesForNulgath[Member].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var ForgeGemStonesForNulgath = globalThis.ForgeGemStonesForNulgath = class ForgeGemStonesForNulgath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Nation.GemStonesOfnulgath();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ForgeGemStonesForNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
