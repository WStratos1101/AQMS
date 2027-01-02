// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/FrostvaleBadges.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var FrostvaleBadges = globalThis.FrostvaleBadges = class FrostvaleBadges {
  constructor() {
    this.badge1 = "World Savior";
    this.badge2 = "Frost Defanged";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Frostvale() { return __singleton("CoreFrostvale"); }
  set Frostvale(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badges();
    Core.SetOptions(false);
  }
  Badges() {
    if ((Core.HasWebBadge(this.badge1) && Core.HasWebBadge(this.badge2))) {
      Core.Logger(`Already have the Frostvale badges`);
      return;
    }
    if (!Core.HasWebBadge(this.badge1)) {
      Core.Logger("World Savior: Reward from; \u0022Face Kezeroth\u0022 Quest.");
    }
    if (!Core.HasWebBadge(this.badge2)) {
      Core.Logger("Frost Defanged: Reward from; \u0022Defeat Frostfang (Evil/Good)\u0022 ");
    }
    Core.Logger("Doing Frostvale story for badges");
    this.Frostvale.DoAll();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FrostvaleBadges();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
