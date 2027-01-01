// Transpiled by AQMS Roslyn AST Transpiler from Nation/NulgathsCombatStyles/SoulReaperofNulgath.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var SoulReaperofNulgath = globalThis.SoulReaperofNulgath = class SoulReaperofNulgath {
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
    this.Example();
    Core.SetOptions(false);
  }
  Example() {
    if (Core.CheckInventory("item")) {
      return;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SoulReaperofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
