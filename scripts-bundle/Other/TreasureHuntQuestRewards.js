// Transpiled by AQMS Roslyn AST Transpiler from Other/TreasureHuntQuestRewards.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/DracoCon.js");

var TreasureHuntQuest = globalThis.TreasureHuntQuest = class TreasureHuntQuest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DR() { return __singleton("DracoCon"); }
  set DR(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    this.TreasureHuntRewards();
    Core.SetOptions(true);
  }
  DoQuest(CBoA = false) {
    this.DR.StoryLine();
    this.TreasureHuntRewards(CBoA);
  }
  TreasureHuntRewards(questID = 5373, CBoA = false) {
    if ((CBoA && Core.CheckInventory("Spiked Slayer Mace"))) {
      return;
    }
    let RewardOptions = (CBoA ? Array.from((Core.EnsureLoad(questID).Rewards || []).filter((x => (x.Name === "Spiked Slayer Mace"))) || []) : Core.EnsureLoad(questID).Rewards);
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(questID);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, false))) {
          Core.HuntMonster("dracocon", "Treasure Pile", "Treasure Searched", false);
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TreasureHuntQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
