// Transpiled by AQMS Roslyn AST Transpiler from Enhancement/SmartEnhance.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var SmartEnhance = globalThis.SmartEnhance = class SmartEnhance {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    this.DoSmartEnhance();
    Core.SetOptions(false);
  }
  DoSmartEnhance() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    this.Adv.SmartEnhance(className, true);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SmartEnhance();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
