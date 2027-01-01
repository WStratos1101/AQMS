// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/ShadowVaultChampion.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowVault.js");

var ShadowVaultChampion = globalThis.ShadowVaultChampion = class ShadowVaultChampion {
  constructor() {
    this.badge = "ShadowScythe Champion";
    this.Bot = Bot;
    this.Core = Core;
  }
  get SV() { return __singleton("ShadowVault"); }
  set SV(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Doing ShadowVault story for ${this.badge} badge`);
    this.SV.StoryLine();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowVaultChampion();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
