// Transpiled by AQMS Roslyn AST Transpiler from Nation/Materials/BloodFromtheVoid.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/Nation/TercesInvasion.js");

var BloodFromTheVoid = globalThis.BloodFromTheVoid = class BloodFromTheVoid {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get TI() { return __singleton("TercesInvasion"); }
  set TI(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.TI.StoryLine();
    this.Nation.BloodFromTheVoid(300);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodFromTheVoid();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
