// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/YouChuteYouScore.cs

var YouChuteYouScoreBadge = globalThis.YouChuteYouScoreBadge = class YouChuteYouScoreBadge {
  constructor() {
    this.badge = "You /Chute, You Score";
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Kicking some balls for the ${this.badge}`);
    Core.Join("chute");
    Core.EnsureAccept(8543);
    Bot.Map.GetMapItem(9837);
    Core.Sleep();
    Core.EnsureComplete(8543);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YouChuteYouScoreBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
