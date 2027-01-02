// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/LegionCastle.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var GetLegionCastle = globalThis.GetLegionCastle = class GetLegionCastle {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.AllYourBaseAreBelongToUs();
    Core.SetOptions(false);
  }
  AllYourBaseAreBelongToUs() {
    if (Core.CheckInventory("Legion Castle")) {
      return;
    }
    this.Legion.FarmLegionToken(25000);
    if (!Core.CheckInventory("Shadow Shroud", 15)) {
      this.Daily.ShadowShroud();
    }
    if (Core.CheckInventory("Shadow Shroud", 15)) {
      Core.BuyItem("Underworld", 238, "Legion Castle");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GetLegionCastle();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
