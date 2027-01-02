// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/REP-based/Arachnomancer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/RavenlossSaga.js");

var Arachnomancer = globalThis.Arachnomancer = class Arachnomancer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get RavenlossSaga() { return __singleton("RavenlossSaga"); }
  set RavenlossSaga(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetArach();
    Core.SetOptions(false);
  }
  GetArach(rankUpClass = true) {
    if (Core.CheckInventory("Arachnomancer")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Arachnomancer");
      }
      return;
    }
    this.RavenlossSaga.DoAll();
    this.Farm.RavenlossREP();
    Core.BuyItem("ravenloss", 850, "Arachnomancer", 14837);
    if (rankUpClass) {
      this.Adv.RankUpClass("Arachnomancer");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Arachnomancer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
