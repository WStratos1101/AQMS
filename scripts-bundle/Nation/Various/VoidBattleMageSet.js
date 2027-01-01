// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/VoidBattleMageSet.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/VasalkarLairWar.js");

var VoidBattleMageSet = globalThis.VoidBattleMageSet = class VoidBattleMageSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get War() { return __singleton("LairWar"); }
  set War(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSet();
    Core.SetOptions(false);
  }
  GetSet() {
    this.War.Attack();
    let RewardOptions = Core.EnsureLoad(6694).Rewards;
    for (const item of __iter(RewardOptions)) {
      Bot.Drops.Add(item.Name);
    }
    let PreInv = [];
    Core.RegisterQuests(6694);
    Core.EquipClass(ClassType.Solo);
    for (const Reward of __iter((RewardOptions || []).filter((item => (item.Name != null))))) {
      Core.KillMonster("lairattack", "Eggs", "Left", "Flame Dragon General", Reward.Name);
    }
    for (const item of __iter(RewardOptions)) {
      Core.ToBank(item.ID);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidBattleMageSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
