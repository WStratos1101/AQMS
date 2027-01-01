// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/Bard.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var Bard = globalThis.Bard = class Bard {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBard();
    Core.SetOptions(false);
  }
  GetBard(rankUpClass = true) {
    if (Core.CheckInventory("Bard")) {
      return;
    }
    this.LOC.Kimberly();
    this.Farm.MythsongREP(4);
    Core.BuyItem("mythsong", 186, "Bard");
    if (rankUpClass) {
      this.Adv.RankUpClass("Bard");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Bard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
