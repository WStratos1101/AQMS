// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/MoglinPunter.cs
if (typeof Include === "function") Include("CoreFarms.js");

var MoglinPunt = globalThis.MoglinPunt = class MoglinPunt {
  constructor() {
    this.badge = "Moglin Punter";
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
    if ((Core.HasWebBadge(this.badge) || !Core.isSeasonalMapActive("punt"))) {
      Core.Logger(`Already have the ${this.badge} badge, or the map is not available.`);
      return;
    }
    Core.EnsureAccept(8532);
    Core.GetMapItem(9714, 1, "punt-100000");
    Core.EnsureComplete(8532);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MoglinPunt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
