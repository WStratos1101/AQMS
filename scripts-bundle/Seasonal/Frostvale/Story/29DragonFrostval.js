// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/Story/29DragonFrostval.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var DragonFrostval = globalThis.DragonFrostval = class DragonFrostval {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Frost() { return __singleton("CoreFrostvale"); }
  set Frost(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Frost.DragonFrostval();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonFrostval();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
