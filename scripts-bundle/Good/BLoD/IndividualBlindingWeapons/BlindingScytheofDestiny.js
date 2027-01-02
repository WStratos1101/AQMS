// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/IndividualBlindingWeapons/BlindingScytheofDestiny.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var BlindingScytheofDestiny = globalThis.BlindingScytheofDestiny = class BlindingScytheofDestiny {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.BLOD.GetBlindingWeapon(WeaponOfDestiny.Scythe);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlindingScytheofDestiny();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
