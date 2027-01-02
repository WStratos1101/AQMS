// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/WeaponKits/BasicWeaponKits.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");

var BasicWeaponKits = globalThis.BasicWeaponKits = class BasicWeaponKits {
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
    this.BLOD.BasicWK(1000);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BasicWeaponKits();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
