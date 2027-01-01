// Transpiled by AQMS Roslyn AST Transpiler from Evil/SDKA/0SepulchureDoomKnightArmor.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("CoreStory.js");

var SepulchureDoomKnightArmor = globalThis.SepulchureDoomKnightArmor = class SepulchureDoomKnightArmor {
  constructor() {
    this.OptionsStorage = this.sSDKA.OptionsStorage;
    this.DontPreconfigure = true;
    this.Options = this.sSDKA.Options;
    this.Bot = Bot;
    this.Core = Core;
  }
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  get sSDKA() { return __singleton("CoreSDKA"); }
  set sSDKA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SDKA.DoAll();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SepulchureDoomKnightArmor();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
