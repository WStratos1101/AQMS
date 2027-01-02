// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/NorthlandsMonk.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var NorthlandsMonk = globalThis.NorthlandsMonk = class NorthlandsMonk {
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
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetNlMonk();
    Core.SetOptions(false);
  }
  GetNlMonk(rankUpClass = true) {
    if (!Core.isSeasonalMapActive("frozensoul")) {
      return;
    }
    if (Core.CheckInventory(52413)) {
      this.Adv.RankUpClass("Northlands Monk", true);
      return;
    }
    Core.AddDrop(52413);
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Northlands Monk"))) {
      Core.KillMonster("frozensoul", "r4", "Left", "Frozensoul Queen", "Northlands Monk", false);
    }
    if (rankUpClass) {
      this.Adv.RankUpClass("Northlands Monk", true);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NorthlandsMonk();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
