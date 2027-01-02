// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/Unidentified13.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var Uni13 = globalThis.Uni13 = class Uni13 {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Nation.FarmUni13(13);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Uni13();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
