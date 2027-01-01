// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/WeaponKits/AdvancedWeaponKit.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");

var AdvancedWeaponKit = globalThis.AdvancedWeaponKit = class AdvancedWeaponKit {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BLOD.AdvancedWK(1000);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AdvancedWeaponKit();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
