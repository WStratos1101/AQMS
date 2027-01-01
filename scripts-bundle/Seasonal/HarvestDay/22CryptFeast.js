// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/22CryptFeast.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var CryptFeast = globalThis.CryptFeast = class CryptFeast {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HarvestDay.CharityFeast();
    this.HarvestDay.CryptFeast();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CryptFeast();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
