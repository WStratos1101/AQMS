// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Rustbucket.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Rustbucket = globalThis.Rustbucket = class Rustbucket {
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
    this.GetRustbucket();
    Core.SetOptions(false);
  }
  GetRustbucket(rankUpClass = true) {
    if (Core.CheckInventory("Rustbucket")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Rustbucket");
      }
      return;
    }
    Core.AddDrop("Rustbucket");
    if (!Core.CheckInventory("Rustbucket")) {
      Core.GetMapItem(12756, 1, "crashsite");
      Bot.Wait.ForPickup("Rustbucket");
    }
    if (rankUpClass) {
      this.Adv.RankUpClass("Rustbucket");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Rustbucket();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
