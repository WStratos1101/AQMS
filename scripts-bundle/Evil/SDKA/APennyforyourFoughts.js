// Transpiled by AQMS Roslyn AST Transpiler from Evil/SDKA/APennyforyourFoughts.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("CoreStory.js");

var DSOPenny = globalThis.DSOPenny = class DSOPenny {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["DoomCoin", "Dark Spirit Orb", "Shadow Creeper Enchant"] || [])));
    Core.SetOptions();
    this.SDKA.Penny();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DSOPenny();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
