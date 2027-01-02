// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/RandomWeaponOfNulgath.cs
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreFarms.js");

var RandomWepofNul = globalThis.RandomWepofNul = class RandomWepofNul {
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
    this.GetWep();
    Core.SetOptions(false);
  }
  GetWep() {
    if (Core.CheckInventory("Random Weapon of Nulgath")) {
      return;
    }
    this.Nation.Supplies("Random Weapon of Nulgath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RandomWepofNul();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
