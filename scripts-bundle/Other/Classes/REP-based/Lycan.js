// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/Lycan.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var Lycan = globalThis.Lycan = class Lycan {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLycan();
    Core.SetOptions(false);
  }
  GetLycan(rankUpClass = true) {
    if (Core.CheckInventory("Lycan")) {
      return;
    }
    this.LOC.Wolfwing();
    this.Farm.LycanREP();
    Core.BuyItem("lycan", 161, "Lycan");
    if (rankUpClass) {
      this.Adv.RankUpClass("Lycan");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Lycan();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
