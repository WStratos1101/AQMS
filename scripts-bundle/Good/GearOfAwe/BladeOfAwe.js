// Transpiled by AQMS Roslyn AST Transpiler from Good/GearOfAwe/BladeOfAwe.cs
if (typeof Include === "function") Include("CoreFarms.js");

var BladeOfAwe = globalThis.BladeOfAwe = class BladeOfAwe {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBoA();
    Core.SetOptions(false);
  }
  GetBoA() {
    this.Farm.BladeofAweREP(6, true);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BladeOfAwe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
