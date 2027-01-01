// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/BrightPaladinPresentsRewards.cs

var BrightPaladinPresents = globalThis.BrightPaladinPresents = class BrightPaladinPresents {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(true);
  }
  DoQuest() {
    this.AutoReward(6553);
  }
  AutoReward(questID = 0) {
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    Bot.Drops.Add(Core.QuestRewards(questID));
    Core.EquipClass(ClassType.Solo);
    for (const item of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID))) {
        Core.EnsureAccept(questID);
        Core.HuntMonster("birthday", "Birthday Cake", "Slice of Cake", false);
        Core.HuntMonster("birthday", "Birthday Cake", "Fork", false);
        Core.HuntMonster("birthday", "Birthday Cake", "Holy Wasabi", false);
        Core.EnsureComplete(questID, item.ID);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BrightPaladinPresents();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
