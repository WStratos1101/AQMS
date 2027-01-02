// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/LightMage.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var LightMage = globalThis.LightMage = class LightMage {
  constructor() {
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLM();
    Core.SetOptions(false);
  }
  GetLM(rankUpClass = true) {
    if (Core.CheckInventory("LightMage")) {
      return;
    }
    Core.BuyItem("celestialrealm", 1353, "Evolved LightCaster");
    Core.BuyItem("celestialrealm", 1613, "LightMage Class Token A");
    Core.BuyItem("celestialrealm", 1612, 44838, 4885, 1);
    if (rankUpClass) {
      this.Adv.RankUpClass("LightMage");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LightMage();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
