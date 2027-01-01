// Transpiled by AQMS Roslyn AST Transpiler from Other/GrimDarkSet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/MustyCave.js");

var GrimDarkSet = globalThis.GrimDarkSet = class GrimDarkSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Cave() { return __singleton("MustyCave"); }
  set Cave(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    if (!Bot.Quests.IsUnlocked(7049)) {
      this.Cave.Storyline();
    }
    let RewardOptions = Core.EnsureLoad(7049).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        continue;
      }
      Core.FarmingLogger(Reward.Name, 1);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name))) {
        Core.EnsureAccept(7049);
        Core.HuntMonster("mustycave", "Mogdring", "Golden Gear", 5, false);
        Core.HuntMonster("mustycave", "Spy Drone", "Aura Core", 25, false);
        Core.HuntMonster("mustycave", "Guard Drone", "Dimension Stabilizer", 35, false);
        Core.EnsureComplete(7049, Reward.ID);
        Core.JumpWait();
        Core.ToBank(Reward.Name);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GrimDarkSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
