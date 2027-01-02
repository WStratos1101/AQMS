// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/FiendToken.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/HanzoOrbQuest.js");
if (typeof Include === "function") Include("Nation/VoidKnightSwordQuest.js");

var FiendToken = globalThis.FiendToken = class FiendToken {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HanzoOrbQuest() { return __singleton("HanzoOrbQuest"); }
  set HanzoOrbQuest(_v) {}
  get VoidKnightSword() { return __singleton("VoidKnightSword"); }
  set VoidKnightSword(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FarmFiendToken();
    Core.SetOptions(false);
  }
  FarmFiendToken() {
    if (!Core.IsMember) {
      this.HanzoOrbQuest.HanzoOrb("FiendToken, 30");
    }
    this.Nation.FarmFiendToken();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendToken();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
