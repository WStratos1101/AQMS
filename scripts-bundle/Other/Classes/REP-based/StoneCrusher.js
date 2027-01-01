// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/StoneCrusher.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/BrightOak.js");

var StoneCrusher = globalThis.StoneCrusher = class StoneCrusher {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get Oak() { return __singleton("BrightOak"); }
  set Oak(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSC();
    Core.SetOptions(false);
  }
  GetSC(rankUpClass = true) {
    if (Core.CheckInventory("StoneCrusher")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("StoneCrusher");
      }
      return;
    }
    this.LOC.Kimberly();
    this.Oak.doall();
    this.Farm.MythsongREP();
    this.Adv.BuyItem("Gaiazor", 1210, 33394, 4222);
    if (rankUpClass) {
      this.Adv.RankUpClass("StoneCrusher");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new StoneCrusher();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
