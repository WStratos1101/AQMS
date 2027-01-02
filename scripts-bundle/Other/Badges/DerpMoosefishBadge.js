// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/DerpMoosefishBadge.cs
if (typeof Include === "function") Include("CoreFarms.js");

var DerpMoosefishBadge = globalThis.DerpMoosefishBadge = class DerpMoosefishBadge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if ((Core.HasAchievement(14) || Core.HasWebBadge("Derp Moosefish"))) {
      return;
    }
    this.Farm.FishingREP(11, true);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DerpMoosefishBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
