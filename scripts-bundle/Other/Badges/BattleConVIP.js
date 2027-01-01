// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/BattleConVIP.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/UnderGroundLab.js");

var BattleConVIP = globalThis.BattleConVIP = class BattleConVIP {
  constructor() {
    this.badge = "BattleCon VIP";
    this.Bot = Bot;
    this.Core = Core;
  }
  get UGL() { return __singleton("UnderGroundLab"); }
  set UGL(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Doing UnderGroundLab story for ${this.badge} badge`);
    this.UGL.partofundergroundlabb();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BattleConVIP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
