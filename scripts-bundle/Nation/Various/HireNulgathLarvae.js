// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/HireNulgathLarvae.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var HireNulgathLarvae = globalThis.HireNulgathLarvae = class HireNulgathLarvae {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.getthething();
    Core.SetOptions(false);
  }
  getthething() {
    if (Core.CheckInventory("Nulgath Larvae")) {
      return;
    }
    this.Nation.HireNulgathLarvae();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HireNulgathLarvae();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
