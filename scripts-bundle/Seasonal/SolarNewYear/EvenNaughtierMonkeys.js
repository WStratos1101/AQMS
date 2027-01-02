// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SolarNewYear/EvenNaughtierMonkeys.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Seasonal/SolarNewYear/WaterWar.js");

var EvenNaughtierMonkeys = globalThis.EvenNaughtierMonkeys = class EvenNaughtierMonkeys {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get WW() { return __singleton("WaterWar"); }
  set WW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Rewards();
    Core.SetOptions(false);
  }
  Rewards() {
    this.WW.StoryLine();
    let rewards = Core.QuestRewards(6821);
    Core.AddDrop(rewards);
    Core.RegisterQuests(6821);
    for (const item of __iter(rewards)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item))) {
        Core.HuntMonster("waterwar", "Temple Gibbon", "Clean Rag", 7);
      }
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvenNaughtierMonkeys();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
