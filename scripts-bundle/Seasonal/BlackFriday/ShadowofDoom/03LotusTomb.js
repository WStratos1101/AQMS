// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/ShadowofDoom/03LotusTomb.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/ShadowofDoom/CoreShadowofDoom.js");

var LotusTomb = globalThis.LotusTomb = class LotusTomb {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CoreSoD() { return __singleton("CoreShadowofDoom"); }
  set CoreSoD(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CoreSoD.LotusTomb();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LotusTomb();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
