// Transpiled by AQMS Roslyn AST Transpiler from Army/OneClient/AllRankAllClasses.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("Tools/RankUpAllClasses.js");

var AllRankAllClasses = globalThis.AllRankAllClasses = class AllRankAllClasses {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  get RUA() { return __singleton("RankUpAll"); }
  set RUA(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoTheThing();
    Core.SetOptions(false);
  }
  DoTheThing() {
    (Bot.Options.ReloginServer = (((Bot.Options.ReloginServer ?? "Twilly")) ?? ["Twilly", "Twig"][new Random().Next(2)]));
    while ((!Bot.ShouldStop() && this.Army.doForAll())) {
      if ((Core.InventoryBagFreeSlots <= 0)) {
        continue;
      }
      this.RUA.RankUpAllClasses();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AllRankAllClasses();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
