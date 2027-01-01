// Transpiled by AQMS Roslyn AST Transpiler from Other/DiabolicalShadowHunterSet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Banished.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
if (typeof Include === "function") Include("Story/LostVilla.js");

var DiabolicalShadowHunterSet = globalThis.DiabolicalShadowHunterSet = class DiabolicalShadowHunterSet {
  constructor() {
    this.QuestID = 10053;
    this.Bot = Bot;
    this.Core = Core;
  }
  get LV() { return __singleton("LostVilla"); }
  set LV(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.LV.Storyline();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    let RewardOptions = Core.EnsureLoad(this.QuestID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.ID);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      Core.Logger((Core.CheckInventory(Reward.ID, false) ? `${Reward.Name}: ✅` : `${Reward.Name} ❌`));
      if (Core.CheckInventory(Reward.ID, false)) {
        continue;
      }
      Core.FarmingLogger(Reward.Name, 1);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID))) {
        Core.EnsureAccept(10053);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("brokenwoods", "Eldritch Amalgamation", "Eldritch Amalgamation\u0027s Strained Eye");
        Core.HuntMonster("backroom", "Book Wyrm", "Book Wyrm\u0027s Wretched Vein", 2);
        Core.HuntMonster("lostvilla", "Eldritch Parasite", "Eldritch Parasite\u0027s Infested Arteries", 12);
        Core.HuntMonster("lostvilla", "Covetous Disgrace", "Covetous Disgrace\u0027s Mangled Rib", 3);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("lostvilla", "Mutilated Atrocity", "Mutilated Atrocity\u0027s Dismembered Winglet", 5);
        Core.EnsureComplete(10053);
      }
      Core.JumpWait();
      Core.ToBank(Reward.ID);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DiabolicalShadowHunterSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
