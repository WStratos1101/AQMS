// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/Nulgath/VanquishTheBetrayers.cs
if (typeof Include === "function") Include("CoreFarms.js");

var VanquishTheBetrayers = globalThis.VanquishTheBetrayers = class VanquishTheBetrayers {
  constructor() {
    this.QuestID = 9932;
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    let RewardOptions = Core.EnsureLoad(this.QuestID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        return;
      }
      Core.FarmingLogger(Reward.Name, 1);
      Core.HuntMonsterQuestChoose(this.QuestID, Reward.Name, [["voidrefuge", "Nation Outrider", ClassType.Farm], ["fiendpast", "Scarvitas", ClassType.Farm], ["darkalliance", "Shadowblade", ClassType.Farm]]);
      Core.JumpWait();
      Bot.Wait.ForPickup(Reward.Name);
      Core.ToBank(Reward.Name);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VanquishTheBetrayers();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
