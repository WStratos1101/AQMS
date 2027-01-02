// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/EnchantedRodofGreasedLightning.cs
if (typeof Include === "function") Include("CoreFarms.js");

var EnchantedRodofGreasedLightning = globalThis.EnchantedRodofGreasedLightning = class EnchantedRodofGreasedLightning {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    Core.HuntMonster("crashruins", "CluckMoo Idol", "Enchanted Rod of Greased Lightning", false);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EnchantedRodofGreasedLightning();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
