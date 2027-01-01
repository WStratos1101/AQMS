// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Sentinel.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Sentinel = globalThis.Sentinel = class Sentinel {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSentinel();
    Core.SetOptions(false);
  }
  GetSentinel(rankUpClass = true) {
    Core.Logger(((Core.HasWebBadge("16h Upholder") || Core.HasWebBadge("16th Upholder")) ? "true" : "false"));
    if ((((Core.HasWebBadge("16h Upholder") || Core.HasWebBadge("16th Upholder"))) && Core.CheckInventory("Sentinel"))) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Sentinel");
      }
      return;
    }
    Core.BuyItem(Bot.Map.Name(), 2491, "Sentinel");
    if (rankUpClass) {
      this.Adv.RankUpClass("Sentinel");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Sentinel();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
