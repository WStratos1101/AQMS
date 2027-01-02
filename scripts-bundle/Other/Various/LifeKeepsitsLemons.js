// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/LifeKeepsitsLemons.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Extinction.js");

var LifeKeepsitsLemons = globalThis.LifeKeepsitsLemons = class LifeKeepsitsLemons {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get extinction() { return __singleton("Extinction"); }
  set extinction(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetItems();
    Core.SetOptions(false);
  }
  GetItems() {
    this.extinction.StoryLine();
    let QuestID = 10054;
    let RewardOptions = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID).Rewards));
    if ((RewardOptions == null)) {
      Core.Logger("Failed to load quest rewards.");
      return;
    }
    Core.AddDrop(Core.QuestRewards(QuestID));
    Core.EquipClass(ClassType.Solo);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        Core.Logger(`${Reward.Name} Owned!`);
        continue;
      }
      Core.FarmingLogger(Reward.Name);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID))) {
        Core.Unbank(91629);
        Core.EnsureAccept(10054);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("extinction", "Lard", "Lemon Lard", 10);
        Core.HuntMonster("extinction", "Gelatinous Slime", "Slime Gelatin", 10);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("extinction", "SN.O.W. Challenge", "SN.O.W. Ice", 1, false);
        Core.EnsureComplete(10054);
      }
      Core.JumpWait();
      Core.ToBank(Reward.ID);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LifeKeepsitsLemons();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
