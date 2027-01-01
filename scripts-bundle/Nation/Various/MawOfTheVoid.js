// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/MawOfTheVoid.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiegeMerge.js");

var MawOfTheVoid = globalThis.MawOfTheVoid = class MawOfTheVoid {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Jug() { return __singleton("JuggernautItemsofNulgath"); }
  set Jug(_v) {}
  get TSM() { return __singleton("TempleSiegeMerge"); }
  set TSM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    if (Core.CheckInventory(Core.QuestRewards(10020))) {
      return;
    }
    if (!Bot.Quests.HasBeenCompleted(9541)) {
      Core.ChainComplete(9541);
    }
    this.Farm.EvilREP(9);
    Core.AddDrop(Array.from((Core.EnsureLoad(10020).Requirements || []).map((req => req.Name)) || []));
    let RewardOptions = Core.EnsureLoad(10020).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        return;
      }
      Core.FarmingLogger(Reward.Name, 1);
      Core.EnsureAccept(10020);
      this.Nation.FarmTaintedGem(175);
      this.Nation.EssenceofNulgath(40);
      this.Jug.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Dark_Makaiof_Nulgath);
      Core.HuntMonster("legioncrypt", "Brutus", "Adventus Wolf", false);
      Core.HuntMonster("battleundere", "Hot Mama", "Hot Mama", false);
      if (!Core.CheckInventory("Borgar")) {
        let LoggedBefore = false;
        while ((!Bot.ShouldStop() && !Core.CheckInventory("Burger Buns", 5))) {
          Core.EnsureAccept(7522);
          Core.HuntMonster("borgars", "Burglinster", "Burglinster Cured", !LoggedBefore);
          Core.EnsureComplete(7522);
          Bot.Wait.ForPickup("Burger Buns");
          (LoggedBefore = true);
        }
      }
      Core.BuyItem("borgars", 1884, 54650, 7387);
      this.TSM.BuyAllMerge("Abyssal Makai");
      Core.EnsureComplete(10020, Reward.ID);
      Core.JumpWait();
      Core.ToBank(Reward.Name);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MawOfTheVoid();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
