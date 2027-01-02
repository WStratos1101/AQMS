// Transpiled by AQMS Roslyn AST Transpiler from Nation/VoidKnightSwordQuest.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var VoidKnightSword = globalThis.VoidKnightSword = class VoidKnightSword {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.Nation.VoidKnightSwordQuest();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidKnightSword();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
