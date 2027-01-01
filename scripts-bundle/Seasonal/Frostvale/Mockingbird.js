// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/Mockingbird.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");
if (typeof Include === "function") Include("Story/Glacera.js");

var Mockingbird = globalThis.Mockingbird = class Mockingbird {
  constructor() {
    this.QuestID = 10004;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Frost() { return __singleton("CoreFrostvale"); }
  set Frost(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    this.Frost.HolidayHotel();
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
      Core.EnsureAccept(this.QuestID);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("holidayhotel", "Hotel Guest", "Guest\u0027s Ornament", 10, false);
      Core.HuntMonster("holidayhotel", "Cold Apparition", "Apparition\u0027s Eye", 10, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("holidayhotel", "Memory Leech", "Stolen Memory", false);
      Core.EnsureComplete(this.QuestID, Reward.ID);
      Core.JumpWait();
      Core.ToBank(Reward.Name);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Mockingbird();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
