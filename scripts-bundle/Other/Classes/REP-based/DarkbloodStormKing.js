// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/DarkbloodStormKing.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var DarkbloodStormKing = globalThis.DarkbloodStormKing = class DarkbloodStormKing {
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
    this.GetDSK();
    Core.SetOptions(false);
  }
  GetDSK(rankUpClass = true) {
    if (Core.CheckInventory("Darkblood StormKing")) {
      return;
    }
    this.LOC.Lionfang();
    this.Adv.BuyItem("stormtemple", 544, "Darkblood StormKing", 10412);
    if (rankUpClass) {
      this.Adv.RankUpClass("Darkblood StormKing");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkbloodStormKing();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
