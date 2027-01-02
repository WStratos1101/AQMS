// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/ArtIficialErrorBadge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/AprilFools/EbilArt.js");

var ArtificialErrorBadge = globalThis.ArtificialErrorBadge = class ArtificialErrorBadge {
  constructor() {
    this.badge = "Art-ificial Error";
    this.Bot = Bot;
    this.Core = Core;
  }
  get EA() { return __singleton("EbilArt"); }
  set EA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBadge();
    Core.SetOptions(false);
  }
  GetBadge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge.`);
      return;
    }
    this.EA.StoryLine();
    Core.EnsureAccept(9666);
    Core.GetMapItem(12883, 17, "ebilart");
    Core.EnsureComplete(9666);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArtificialErrorBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
