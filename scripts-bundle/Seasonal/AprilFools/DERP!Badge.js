// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/DERP!Badge.cs
if (typeof Include === "function") Include("CoreStory.js");

var DERPBadge = globalThis.DERPBadge = class DERPBadge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBadge();
    Core.SetOptions(false);
  }
  GetBadge() {
    if (Core.isCompletedBefore(8007)) {
      return;
    }
    if (!Core.isSeasonalMapActive("gardenquest")) {
      return;
    }
    Core.AddDrop(["Rainbow Derpicorn Guard (L)", "Rainbow Derpicorn Guard (R)"]);
    Core.Logger("Hunting For Item: \u0022Rainbow Derpicorn Guard(R)\u0022");
    while ((!Bot.ShouldStop() && !Bot.House.Contains("Rainbow Derpicorn Guard (R)"))) {
      Core.HuntMonster("battlefools", "Rainbow Derpicorn", false);
    }
    Core.EnsureAccept(8007);
    Core.HuntMonster("gardenquest", "Sketchy Chickencow", "Sketchy Chickencow Slain");
    Core.EnsureComplete(8007);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DERPBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
