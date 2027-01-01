// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/HeLimedMe.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Extinction.js");

var HeLimedMe = globalThis.HeLimedMe = class HeLimedMe {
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
    let QuestID = 10585;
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
        Core.EnsureAccept(QuestID);
        Core.HuntMonster("Ectocave", "Ektorax", "Regurgitated Key");
        Core.KillMonster("ectocave", "r1", "Left", "*", "Ecto Slime", 50);
        Core.EnsureComplete(QuestID);
      }
      Core.JumpWait();
      Core.ToBank(Reward.ID);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HeLimedMe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
