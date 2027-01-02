// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/ZorbakPunter.cs
if (typeof Include === "function") Include("CoreFarms.js");

var ZorbakPunt = globalThis.ZorbakPunt = class ZorbakPunt {
  constructor() {
    this.badge = "Zorbak Punter";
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
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge `);
      return;
    }
    if (!Core.isSeasonalMapActive("zorbakpunt")) {
      return;
    }
    Core.Logger(`Doing quest for ${this.badge} badge, Purely Rng based, good luck`);
    while ((!Bot.ShouldStop() && !Core.HasWebBadge(this.badge))) {
      Core.GetMapItem(7184, 1, "zorbakpunt-100000");
      Core.ChainComplete(7429);
      Bot.Log("Waiting ~5seconds or so for the badge to register ( quest may repeat)");
      Bot.Sleep(5000);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ZorbakPunt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
