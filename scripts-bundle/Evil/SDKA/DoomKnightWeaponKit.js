// Transpiled by AQMS Roslyn AST Transpiler from Evil/SDKA/DoomKnightWeaponKit.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("CoreStory.js");

var DoomKnightWeaponKit = globalThis.DoomKnightWeaponKit = class DoomKnightWeaponKit {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SDKA.DoomKnightWK("Ominous Aura", 10000);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomKnightWeaponKit();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
