// Transpiled by AQMS Roslyn AST Transpiler from Farm/Leveling.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Leveling = globalThis.Leveling = class Leveling {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoLeveling();
    Core.SetOptions(false);
  }
  DoLeveling() {
    this.Farm.Experience();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Leveling();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
