// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/TreasuresOfAotearoa.cs

var TreasuresOfAotearoa = globalThis.TreasuresOfAotearoa = class TreasuresOfAotearoa {
  constructor() {
    this.questID = 9279;
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Rewards();
    Core.SetOptions(true);
  }
  Rewards() {
    Core.AddDrop(Core.QuestRewards(this.questID));
    Core.EquipClass(ClassType.Farm);
    for (const Item of __iter((Core.QuestRewards(this.questID) || []).slice(4, 9))) {
      if (Core.CheckInventory(Item, false)) {
        Core.Logger(`${Item} Found.`);
      } else {
        let rewards = Core.EnsureLoad(this.questID).Rewards;
        let item = rewards.Find((x => (x.Name === Item)));
        Core.EnsureAccept(this.questID);
        Core.HuntMonster("burningbeach", "Water Goblin", "Stolen Egg", 5, false);
        Core.EnsureComplete(this.questID, ((item?.ID) ?? null));
      }
    }
    Core.RegisterQuests(this.questID);
    while ((!Bot.ShouldStop() && !Core.CheckInventory((Core.QuestRewards(this.questID) || []).slice(2, 3)))) {
      Core.HuntMonster("burningbeach", "Water Goblin", "Stolen Egg", 5, false);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TreasuresOfAotearoa();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
