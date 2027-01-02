// Transpiled by AQMS Roslyn AST Transpiler from Dailies/Cryomancer.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");

var Cryomancer = globalThis.Cryomancer = class Cryomancer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Glac() { return __singleton("GlaceraStory"); }
  set Glac(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoCryomancer();
    Core.SetOptions(false);
  }
  DoCryomancer(rankUpClass = true) {
    if (Core.CheckInventory("Cryomancer")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Cryomancer");
      }
      return;
    }
    this.Glac.DoAll(true);
    this.Daily.Cryomancer();
    if (rankUpClass) {
      this.Adv.RankUpClass("Cryomancer");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Cryomancer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
