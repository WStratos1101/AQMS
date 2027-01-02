// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StarFestival/StarFestivalGift.cs

var StarFestivalGift = globalThis.StarFestivalGift = class StarFestivalGift {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetGifts();
    Core.SetOptions(false);
  }
  GetGifts() {
    let rewards = Core.QuestRewards(6449);
    if ((Core.CheckInventory(rewards) || !Core.isSeasonalMapActive("starfest"))) {
      return;
    }
    Core.AddDrop(rewards);
    Core.RegisterQuests(6449);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards))) {
      Core.HuntMonster("starfest", "Fallen Star", "Fallen Star", 7, false);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new StarFestivalGift();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
