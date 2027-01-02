// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/Stubborn.cs

var Stubborn = globalThis.Stubborn = class Stubborn {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if ((Core.HasAchievement(56) || !Core.IsMember)) {
      Core.Logger((!Core.IsMember ? "Player isnt member" : "Already have the \u0022Stubborn\u0022 badge"));
      return;
    }
    Core.Join("twig-100000", "r2", "left");
    for (let i = 0; (i < 100); i++) {
      Bot.Map.Jump("r2", "left", false);
      Core.Sleep();
      Core.Logger(`Jumping ${i} times`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Stubborn();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
