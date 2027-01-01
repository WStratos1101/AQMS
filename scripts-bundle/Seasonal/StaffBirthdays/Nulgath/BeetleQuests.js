// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/Nulgath/BeetleQuests.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiegeMerge.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");

var BeetleQuests = globalThis.BeetleQuests = class BeetleQuests {
  constructor() {
    this.OptionsStorage = "BeetleQuests";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get TSM() { return __singleton("TempleSiegeMerge"); }
  set TSM(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  ScriptMain(Bot) {
    if (Bot.Config.Get("GetCosmetics")) {
      (Core.BankingBlackList.push(...(Core.QuestRewards(9077, 9078) || [])));
    } else {
      (Core.BankingBlackList.push(...(["Beetle Warlord Pet", "Beetle General Pet", "Beetle EXP"] || [])));
    }
    Core.SetOptions();
    if (Bot.Config.Get("GetCosmetics")) {
      this.Everything();
    } else {
      this.PetAndArmor();
    }
    Core.SetOptions(false);
  }
  Everything() {
    this.GeneralRewards();
    this.WarlordRewards();
  }
  PetAndArmor() {
    this.GetBeetleWarlord();
    this.WarlordRewards("Void Beetle Warlord");
  }
  GetBeetleWarlord() {
    if (Core.CheckInventory(75663)) {
      Core.Logger("\u0022Beetle Warlord Pet\u0022 owned.");
      return;
    }
    if (!Core.CheckInventory(75653)) {
      this.TSM.BuyAllMerge("Beetle General Pet");
    }
    if (!Core.CheckInventory(75663)) {
      Core.AddDrop("Red Ant Pet", "Beetle EXP", "Beetle Warlord Pet");
      Core.EnsureAccept(9077);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Beetle EXP", 8))) {
        Core.EnsureAccept(9076);
        Core.HuntMonster("giant", "Red Ant", "Red Ant Pet", false);
        this.Nation.EssenceofNulgath(10);
        this.HB.FreshSouls(1, 10);
        Core.EnsureCompleteChoose(9076);
        Core.JumpWait();
      }
      this.Adv.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
      Core.EnsureComplete(9077);
      Bot.Wait.ForPickup(75663);
    }
  }
  WarlordRewards(rewardItemName = null, quant = 1) {
    this.GetBeetleWarlord();
    Core.AddDrop("Baby Chaos Dragon", "Reaper\u0027s Soul");
    let RewardOptions = Core.EnsureLoad(9078).Rewards;
    RewardOptions.RemoveAll((item => (item.Name === "Beetle EXP")));
    if (!(!(rewardItemName) || String(rewardItemName).trim().length === 0)) {
      let rewardItem = ((RewardOptions || []).find((x => (x.Name === rewardItemName))) ?? null);
      if ((rewardItem == null)) {
        Core.Logger("The specified reward item name is not available as a reward.");
        return;
      }
      Core.AddDrop(rewardItem.Name);
      Core.FarmingLogger(rewardItem.Name, rewardItem.MaxStack);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(rewardItem.ID, quant))) {
        Core.EnsureAccept(9078);
        this.Nation.FarmTotemofNulgath(1);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("dragonchallenge", "Chaos Dragon", "Baby Chaos Dragon", false);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("thevoid", "Reaper", "Reaper\u0027s Soul", false);
        Core.EnsureComplete(9078, rewardItem.ID);
        Core.ToBank(rewardItem.ID);
      }
    } else {
      Core.AddDrop(Core.QuestRewards(9078));
      for (const item of __iter(RewardOptions)) {
        Core.FarmingLogger(item.Name, item.MaxStack);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, item.MaxStack))) {
          Core.EnsureAccept(9078);
          this.Nation.FarmTotemofNulgath(1);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("dragonchallenge", "Chaos Dragon", "Baby Chaos Dragon", false);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("thevoid", "Reaper", "Reaper\u0027s Soul", false);
          Core.EnsureComplete(9078, item.ID);
          Core.ToBank(item.ID);
        }
      }
    }
  }
  GeneralRewards() {
    this.TSM.BuyAllMerge("Beetle General Pet");
    let RewardOptions = Core.EnsureLoad(9076).Rewards;
    RewardOptions.RemoveAll((item => (item.Name === "Beetle EXP")));
    Core.AddDrop(Core.QuestRewards(9076));
    for (const item of __iter(RewardOptions)) {
      Core.FarmingLogger(item.Name, item.MaxStack);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, false))) {
        Core.EnsureAccept(9076);
        Core.HuntMonster("giant", "Red Ant", "Red Ant Pet", false);
        this.Nation.EssenceofNulgath(10);
        this.HB.FreshSouls(1, 10);
        Core.EnsureComplete(9076, item.ID);
        Core.JumpWait();
        Core.ToBank(item.ID);
      }
      if (Bot.Config.Get("BankExtras")) {
        Core.ToBank(item.ID);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeetleQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
