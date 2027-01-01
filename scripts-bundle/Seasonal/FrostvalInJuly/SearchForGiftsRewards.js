// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/FrostvalInJuly/SearchForGiftsRewards.cs
if (typeof Include === "function") Include("Seasonal/FrostvalInJuly/frostblademaster.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");

var SearchForGiftsRewards = globalThis.SearchForGiftsRewards = class SearchForGiftsRewards {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get FBM() { return __singleton("FrostBladeMaster"); }
  set FBM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.SearchForGifts();
    Core.SetOptions(false);
  }
  SearchForGifts() {
    this.FBM.SagaName();
    if (!Core.isSeasonalMapActive("akibalight")) {
      return;
    }
    let rewards = Core.QuestRewards(6992);
    if (Core.CheckInventory(rewards, false)) {
      return;
    }
    Core.AddDrop(rewards);
    Core.RegisterQuests(6992);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards))) {
      Core.HuntMonster("bamboo", "Bamboo Wisp", "Red-Wrapped Gift", 5);
    }
    Core.CancelRegisteredQuests();
    Core.ToBank(rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SearchForGiftsRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
