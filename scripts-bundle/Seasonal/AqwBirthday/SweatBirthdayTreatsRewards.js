// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/SweatBirthdayTreatsRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");

var SweatBirthdayTreatsRewards = globalThis.SweatBirthdayTreatsRewards = class SweatBirthdayTreatsRewards {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.QuestFarming();
    Core.SetOptions(false);
  }
  QuestFarming() {
    let RewardOptions = Core.EnsureLoad(8906).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      (RewardsList.push(Item.Name));
    }
    let Rewards = Array.from(RewardsList || []);
    Bot.Drops.Add(Rewards);
    if (Core.CheckInventory(Rewards, false)) {
      return;
    }
    let i = 0;
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards, false))) {
      Core.EnsureAccept(8906);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("birthday", "Twilly Pinata", "Pinata Candy", 100, false, false);
      Core.EnsureComplete(8906);
      i++;
      if (((i % 5) === 0)) {
        Core.JumpWait();
        Core.ToBank(Rewards);
      }
    }
    Core.ToBank(Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SweatBirthdayTreatsRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
