// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/RgrowBadge.cs

var RGRoWBadge = globalThis.RGRoWBadge = class RGRoWBadge {
  constructor() {
    this.badge = "Radiant Goddess Of War";
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetRGRoWBadge();
    Core.SetOptions(false);
  }
  GetRGRoWBadge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    if (!Core.CheckInventory("Radiant Goddess of War")) {
      Core.Logger("Missing \u0022Radiant Goddess of War\u0022, Cannot get badge", true, true);
    }
    Core.EnsureAccept(9352);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("manacradle", "r10", "Left", "The Mainyu", "Licorice Scale");
    Core.EnsureComplete(9352);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RGRoWBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
