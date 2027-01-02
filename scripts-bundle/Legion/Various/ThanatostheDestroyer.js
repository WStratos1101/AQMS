// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/ThanatostheDestroyer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/IsleOfFotia/CoreIsleOfFotia.js");

var ThanatostheDestroyer = globalThis.ThanatostheDestroyer = class ThanatostheDestroyer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get CoreIsleOfFotia() { return __singleton("CoreIsleOfFotia"); }
  set CoreIsleOfFotia(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    if ((!Core.CheckInventory("Thanatos Paragon Pet") || Core.CheckInventory(Array.from((Core.EnsureLoad(4101).Rewards || []).map((i => i.Name)) || [])))) {
      Core.Logger("Pet not owned, or All Items already owned.", true);
    } else {
      Core.Logger("Thanatos Paragon Pet owned, continuing.");
    }
    let RewardOptions = Core.EnsureLoad(4101).Rewards;
    let QuestRewards = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    this.CoreIsleOfFotia.UnderRealm();
    Bot.Drops.Add(QuestRewards);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(4101);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.ID, false)) {
        Core.Logger(`${Reward.Name} Found.`);
      } else {
        Core.FarmingLogger(Reward.Name, 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID))) {
          Core.HuntMonster("underrealm", "Death", "Become Death", false);
        }
        Bot.Wait.ForPickup(Reward.ID);
        Core.ToBank(Reward.ID);
      }
    }
    Core.CancelRegisteredQuests();
    Core.Logger(`Jobs Done 👍`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThanatostheDestroyer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
