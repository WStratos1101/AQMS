// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/GravelynsWarrior.cs

var GravelynsWarrior = globalThis.GravelynsWarrior = class GravelynsWarrior {
  constructor() {
    this.badge = "Gravelyn\u0027s Warrior";
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if ((Core.HasWebBadge(this.badge) || Core.isCompletedBefore(8671))) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.EnsureAccept(8671);
    Core.KillMonster("shadowfall", "New6", "Left", "*", "Skeleton Defeated", 100);
    Core.EnsureComplete(8671);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GravelynsWarrior();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
