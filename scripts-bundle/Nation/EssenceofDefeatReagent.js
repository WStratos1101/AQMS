// Transpiled by AQMS Roslyn AST Transpiler from Nation/EssenceofDefeatReagent.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var EssenceofDefeatReagent = globalThis.EssenceofDefeatReagent = class EssenceofDefeatReagent {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Nation.EssenceofDefeatReagent();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EssenceofDefeatReagent();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
