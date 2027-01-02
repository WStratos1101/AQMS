// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/GongJiZhanshiSet.cs
if (typeof Include === "function") Include("CoreStory.js");

var GongJiZhanshiSet = globalThis.GongJiZhanshiSet = class GongJiZhanshiSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(true);
  }
  DoQuest() {
    this.QuestsIfNeeded();
    this.GetTheSet(5668, 1);
  }
  GetTheSet(questID = 5668, quant = 1) {
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    for (const item of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, quant))) {
        Core.EnsureAccept(questID);
        Core.HuntMonster("akibacny", "Fiery Lantern", "Lucky Envelope", false);
        Core.EnsureComplete(questID, item.ID);
      }
    }
  }
  QuestsIfNeeded() {
    if ((Core.isCompletedBefore(5667) || !Core.isSeasonalMapActive("akibacny"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5663, "akibacny", 5132);
    this.Story.KillQuest(5663, "akibacny", "Red Chicken");
    this.Story.KillQuest(5664, "akibacny", "Fiery Lantern");
    this.Story.KillQuest(5665, "akibacny", "Xingzhi");
    this.Story.MapItemQuest(5666, "akibacny", 5133);
    this.Story.KillQuest(5667, "akibacny", "Sriracha Holycud");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GongJiZhanshiSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
