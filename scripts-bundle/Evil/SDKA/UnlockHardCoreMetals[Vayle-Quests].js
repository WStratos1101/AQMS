// Transpiled by AQMS Roslyn AST Transpiler from Evil/SDKA/UnlockHardCoreMetals[Vayle-Quests].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("CoreStory.js");

var UnlockHardCoreMetals_Vayle_Quests = globalThis.UnlockHardCoreMetals_Vayle_Quests = class UnlockHardCoreMetals_Vayle_Quests {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SDKA.UnlockHardCoreMetals();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnlockHardCoreMetals_Vayle_Quests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
