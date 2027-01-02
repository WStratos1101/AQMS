// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/MummySlayerAndCruxShadowsDefender.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/CruxShip.js");

var MummySlayerAndCruxShadowsDefender = globalThis.MummySlayerAndCruxShadowsDefender = class MummySlayerAndCruxShadowsDefender {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CS() { return __singleton("CruxShip"); }
  set CS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if ((Core.HasWebBadge("Mummy Slayer") || Core.HasWebBadge("CruxShadows Defender"))) {
      Core.Logger("Already have the Mummy Slayer and CruxShadows Defender badge");
      return;
    }
    Core.Logger("Doing CruxShip story for Mummy Slayer and CruxShadows Defender badge");
    this.CS.StoryLine(true);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MummySlayerAndCruxShadowsDefender();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
