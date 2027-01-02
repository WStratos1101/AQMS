// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Members-CLasses/ChronoAssassin[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ChronoAssassin = globalThis.ChronoAssassin = class ChronoAssassin {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetChronoAss();
    Core.SetOptions(false);
  }
  GetChronoAss(rankUpClass = true) {
    if (Core.CheckInventory("Chrono Assassin")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Chrono Assassin");
      }
      return;
    }
    if (!Core.IsMember) {
      return;
    }
    this.SaeculumGem(12);
    Core.BuyItem("tachyon", 1251, "Chrono Assassin");
    Bot.Wait.ForPickup("Chrono Assassin");
    if (rankUpClass) {
      this.Adv.RankUpClass("Chrono Assassin");
    }
  }
  SaeculumGem(GemQuant) {
    Core.AddDrop("Saeculum Gem");
    Core.Logger(`Farming ${GemQuant} Saeculum Gem`);
    let i = 1;
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Saeculum Gem", GemQuant))) {
      Core.EnsureAccept(5085);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("tachyon", "Svelgr the Devourer", "Svelgr Fang", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("portalwar", "Chronorysa", "Sands of Time", 6, false);
      Core.HuntMonster("portalmaze", "Time Wraith", "Wraith Wisp", 12, false);
      Core.EnsureComplete(5085);
      Bot.Wait.ForPickup("Saeculum Gem");
      Core.Logger(`Complete Quest ${i++} Time[s]`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChronoAssassin();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
