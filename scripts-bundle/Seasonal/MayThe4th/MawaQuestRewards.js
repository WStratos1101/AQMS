// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/MawaQuestRewards.cs

var MawaQuestRewards = globalThis.MawaQuestRewards = class MawaQuestRewards {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    this.DroidForSale();
    this.GetMeParts();
  }
  DroidForSale() {
    if ((Core.CheckInventory(Core.QuestRewards(9745)) || !Core.isSeasonalMapActive("murdermoon"))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(9745));
    let reqs = Core.QuestRequirements(9745);
    this.Farm.Voucher("Gold Voucher 25k", 1);
    Core.HuntMonster("murdermoon", "Tempest Soldier", reqs[1], false);
    Core.HuntMonster("twigguhunt", "Infantry Droid", reqs[2], false);
    Core.ChainComplete(9745);
    Bot.Wait.ForDrop(Core.QuestRewards(9745)[0]);
  }
  GetMeParts() {
    if ((Core.CheckInventory(Core.QuestRewards(10241)) || !Core.isSeasonalMapActive("murdermoon"))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(10241));
    Core.HuntMonsterQuest(10241, ["twigguhunt", "Infantry Droid", ClassType.Farm], ["murdermoon", "Tempest Soldier", ClassType.Farm], ["murdermoon", "Fifth Sepulchure", ClassType.Solo], ["eventhub", "Moon Guard", ClassType.Solo]);
    Bot.Wait.ForDrop(Core.QuestRewards(10241)[0]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MawaQuestRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
