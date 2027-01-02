// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/DarkCrystalShards.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var DarkCrystalShard = globalThis.DarkCrystalShard = class DarkCrystalShard {
  constructor() {
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Nation.FarmDarkCrystalShard();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkCrystalShard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
