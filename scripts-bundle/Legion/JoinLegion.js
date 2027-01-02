// Transpiled by AQMS Roslyn AST Transpiler from Legion/JoinLegion.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var JointheLegion = globalThis.JointheLegion = class JointheLegion {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Combat Trophy"));
    Core.SetOptions(true);
    this.Legion.JoinLegion();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new JointheLegion();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
