// Transpiled by AQMS Roslyn AST Transpiler from Nation/CoreNation.cs
if (typeof Include === "function") Include("CoreFarms.js");

var ChooseReward = globalThis.ChooseReward = { Tainted_Gem: 4769, Dark_Crystal_Shard: 4770, Diamond_of_Nulgath: 4771, Gem_of_Nulgath: 6136, Blood_Gem_of_the_Archfiend: 22332, Totem_of_Nulgath: 5357 };
var ContractExchangeRewards = globalThis.ContractExchangeRewards = { Tainted_Gem: 4769, Dark_Crystal_Shard: 4770, Diamond_of_Nulgath: 4771, Gem_of_Nulgath: 6136, Blood_Gem_of_the_Archfiend: 22332, All: 9999 };
var SwindlesReturnReward = globalThis.SwindlesReturnReward = { Tainted_Gem: 4769, Dark_Crystal_Shard: 4770, Diamond_of_Nulgath: 4771, Gem_of_Nulgath: 6136, Blood_Gem_of_the_Archfiend: 22332, None: 0 };
var VoucherItemTotem = globalThis.VoucherItemTotem = { Totem_of_Nulgath: 5357, Gem_of_Nulgath: 6136 };
var HydraLevel = globalThis.HydraLevel = { Hydra_Head_85: 0, Hydra_Head_90: 1 };
var CoreNation = globalThis.CoreNation = class CoreNation {
  constructor() {
    this.sellMemVoucher = true;
    this.returnPolicyDuringSupplies = true;
    this.bagDrops = ["Blood Gem of the Archfiend", "Dark Crystal Shard", "Diamond of Nulgath", "Gem of Nulgath", "Totem of Nulgath", "Tainted Gem", "Unidentified 10", "Unidentified 13", "Voucher of Nulgath", "Voucher of Nulgath (non-mem)", "Unidentified 24", "Essence of Nulgath", "Unidentified 25", "Fiend Token", "Emblem of Nulgath", "Receipt of Swindle", "Bone Dust", "Nulgath\u0027s Approval", "Archfiend\u0027s Favor", "Unidentified 34", "Essence of Nulgath"];
    this.SuppliesRewards = ["Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Voucher of Nulgath", "Voucher of Nulgath (non-mem)", "Gem of Nulgath", "Unidentified 10", "Essence of Nulgath", "Receipt of Swindle"];
    this.tercessBags = ["Bone Dust"];
    this.betrayalBlades = ["1st Betrayal Blade of Nulgath", "2nd Betrayal Blade of Nulgath", "3rd Betrayal Blade of Nulgath", "4th Betrayal Blade of Nulgath", "5th Betrayal Blade of Nulgath", "6th Betrayal Blade of Nulgath", "7th Betrayal Blade of Nulgath", "8th Betrayal Blade of Nulgath"];
    this.nationMedals = ["Nation Round 1 Medal", "Nation Round 2 Medal", "Nation Round 3 Medal", "Nation Round 4 Medal"];
    this.Receipt = ["Unidentified 1", "Unidentified 6", "Unidentified 9", "Unidentified 16", "Unidentified 20", "Receipt of Swindle", "Dark Crystal Shard", "Diamond of Nulgath", "Gem of Nulgath", "Blood Gem of the Archfiend"];
    this.BloodyChaosSupplies = ["Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Voucher of Nulgath", "Voucher of Nulgath (non-mem)", "Unidentified 10", "Unidentified 13", "Gem of Nulgath", "Relic of Chaos"];
    this.SwindlesReturn = ["Unidentified 1", "Unidentified 6", "Unidentified 9", "Unidentified 16", "Unidentified 20"];
    this.SwindlesReturnRewards = ["Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Gem of Nulgath", "Blood Gem of the Archfiend", "Receipt of Swindle"];
    this._sroeValidSet = ["Blood Gem of the Archfiend", "Dark Crystal Shard", "Gem of Nulgath", "Tainted Gem", "Totem of Nulgath"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get CragName() { return 4845; }
  set CragName(_v) {}
  get hasOBoNPet() { return (Bot.Player.IsMember() && Core.CheckInventory([4809, 5373], true)); }
  set hasOBoNPet(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  Uni(nr) {
    return `Unidentified ${nr}`;
  }
  EssenceofDefeatReagent(quant = 1000) {
    if (Core.CheckInventory("Dark Crystal Shard", quant)) {
      return;
    }
    Core.AddDrop(Array.from(this.tercessBags.Concat(this.bagDrops) || []));
    Core.FarmingLogger("Dark Crystal Shard", quant);
    Core.RegisterQuests(570);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Dark Crystal Shard", quant))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("faerie", "Aracara", "Aracara\u0027s Fang", false, false);
      Core.HuntMonster("hydra", "Hydra Head", "Hydra Scale", false, false);
      Core.KillVath("Strand of Vath\u0027s Hair", 1, false);
      Core.HuntMonster("yokaiwar", "O-dokuro\u0027s Head", "O-dokuro\u0027s Tooth", false, false);
      Core.KillEscherion("Escherion\u0027s Chain", true);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Defeated Makai", 50, false, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("djinn", "Tibicenas", "Tibicenas\u0027 Chain", true, false);
      Bot.Wait.ForPickup("Dark Crystal Shard");
    }
    Core.CancelRegisteredQuests();
  }
  NewWorldsNewOpportunities(item = null, quant = 1) {
    let mobName = null;
    let itemName = null;
    let quantity = null;
    if (((((item != null) && Core.CheckInventory(item, quant))) || !Core.CheckInventory(["Nulgath\u0027s Birthday Gift", "Bounty Hunter\u0027s Drone Pet"], true))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards((Core.CheckInventory("Bounty Hunter\u0027s Drone Pet") ? 6183 : 6697)));
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests((Core.CheckInventory("Bounty Hunter\u0027s Drone Pet") ? 6183 : 6697));
    if ((item == null)) {
      let QuestRewards = [];
      for (const Item of __iter(QuestRewards)) {
        if (Core.CheckInventory(Item.Name, Item.MaxStack)) {
          continue;
        }
        Core.FarmingLogger(Item.Name, Item.MaxStack);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Item.ID, Item.MaxStack))) {
          if ((!Core.CheckInventory("Slugfit Horn", 10) || !Core.CheckInventory("Cyclops Horn", 6))) {
            Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
            if ((Bot.Player.Cell() !== "Slugfit")) {
              Core.Jump("Slugfit", "Bottom");
            }
            for (const _item of __iter([["Slugfit", "Slugfit Horn", 10], ["Cyclops Warlord", "Cyclops Horn", 6]])) {
              if (Core.CheckInventory(itemName, quantity)) {
                continue;
              }
              while ((!Bot.ShouldStop() && !Core.CheckInventory(itemName, quantity))) {
                let mapId = ((mobName === "Slugfit") ? 10 : 9);
                if ((Bot.Monsters.CurrentAvailableMonsters || []).some((monster => (monster.Name === mobName)))) {
                  Core.CanWeAggro();
                  Bot.Combat.Attack(mobName);
                } else {
                  Core.Sleep();
                }
              }
              Bot.Wait.ForPickup(itemName);
            }
          }
          Core.KillMonster("tercessuinotlim", "m2", "Top", "Dark Makai", "Makai Fang", 10, false);
          Core.KillMonster("hydra", "Rune2", "Left", "Fire Imp", "Imp Flame", 6, false);
          Core.KillMonster("greenguardwest", "West12", "Up", "Big Bad Boar", "Wereboar Tusk", 4, false);
        }
      }
      Core.Logger("all items quant maxed");
      Core.CancelRegisteredQuests();
    } else {
      Core.FarmingLogger(item, quant);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
        if ((!Core.CheckInventory("Slugfit Horn", 5) || !Core.CheckInventory("Cyclops Horn", 3))) {
          Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
          for (const _item of __iter([["Slugfit", "Slugfit Horn", 5], ["Cyclops Warlord", "Cyclops Horn", 3]])) {
            while ((!Bot.ShouldStop() && !Core.CheckInventory(itemName, quantity))) {
              if (!Core.CheckInventory(itemName, quantity)) {
                let mapId = ((mobName === "Slugfit") ? 10 : 9);
                if ((Bot.Monsters.CurrentAvailableMonsters || []).some((monster => (monster.Name === mobName)))) {
                  Core.CanWeAggro();
                  Bot.Combat.Attack(mobName);
                } else {
                  Core.Sleep();
                }
              } else {
                break;
              }
              Core.Sleep();
            }
            Bot.Wait.ForPickup(itemName);
          }
        }
        Core.KillMonster("tercessuinotlim", "m2", "Top", "Dark Makai", "Makai Fang", 5, false);
        Core.KillMonster("hydra", "Rune2", "Left", "Fire Imp", "Imp Flame", 3, false);
        Core.KillMonster("greenguardwest", "West12", "Up", "Big Bad Boar", "Wereboar Tusk", 2, false);
      }
      Core.Logger(`${item} is now maxed`);
      Core.CancelRegisteredQuests();
    }
    Core.CancelRegisteredQuests();
  }
  DiamondEvilWar(quant = 1000) {
    if (Core.CheckInventory("Diamond of Nulgath", quant)) {
      return;
    }
    Core.AddDrop("Legion Blade", "Dessicated Heart", "Diamond of Nulgath");
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Diamond of Nulgath", quant);
    let i = 1;
    Core.Join("evilwarnul");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Diamond of Nulgath", quant))) {
      if (Core.IsMember) {
        Core.EnsureAccept(2221);
      } else {
        Core.EnsureAccept(2219);
      }
      Core.HuntMonster("evilwarnul", "Blade Master", "Legion Blade", false, false);
      Core.HuntMonster("evilwarnul", "Blade Master", "Dessicated Heart", 20, false, false);
      Core.HuntMonster("underworld", "Skull Warrior", "Legion Helm", 5, false);
      Core.HuntMonster("underworld", "Skull Warrior", "Undead Skull", 3, false);
      Core.HuntMonster("underworld", "Skull Warrior", "Legion Champion Medal", 5, false);
      if (Core.IsMember) {
        Core.EnsureComplete(2221);
      } else {
        Core.EnsureComplete(2219);
      }
      Bot.Wait.ForPickup("Diamond of Nulgath");
      Core.Logger(`Completed x${i++}`);
      if (Bot.Inventory.IsMaxStack("Diamond of Nulgath")) {
        Core.Logger("Max Stack Hit.");
      } else {
        Core.Logger(`Diamond of Nulgath: ${Bot.Inventory.GetQuantity("Diamond of Nulgath")}/${quant}`);
      }
    }
  }
  ApprovalAndFavor(quantApproval = 5000, quantFavor = 5000) {
    if ((Core.CheckInventory("Nulgath\u0027s Approval", quantApproval) && Core.CheckInventory("Archfiend\u0027s Favor", quantFavor))) {
      return;
    }
    Core.AddDrop("Nulgath\u0027s Approval", "Archfiend\u0027s Favor");
    Core.FarmingLogger("Nulgath\u0027s Approval", quantApproval);
    Core.FarmingLogger("Archfiend\u0027s Favor", quantFavor);
    Core.EquipClass(ClassType.Farm);
    while (((!Bot.ShouldStop() && (Bot.Inventory.GetQuantity("Nulgath\u0027s Approval") < quantApproval)) || (Bot.Inventory.GetQuantity("Archfiend\u0027s Favor") < quantFavor))) {
      if ((Bot.Map.Name() !== "evilwarnul")) {
        Core.Join("evilwarnul");
        Bot.Wait.ForMapLoad("evilwarnul");
      }
      if ((Bot.Player.Cell() !== "r9")) {
        Bot.Map.Jump("r9", "Left", false);
        Bot.Wait.ForCellChange("r9");
      }
      Core.CanWeAggro();
      Bot.Combat.Attack("*");
      Core.Sleep();
    }
  }
  SwindleReturn(item = null, quant = 1000) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(7551)));
    if ((quest == null)) {
      Core.Logger("Swindles Return Policy quest not found.");
      return;
    }
    let Item = ((quest.Rewards || []).find((x => (x.Name === item))) ?? null);
    if (((Item == null) || Core.CheckInventory(Item.Name, quant))) {
      return;
    }
    Core.AddDrop(this.Receipt);
    if ((item != null)) {
      Core.AddDrop(Item.ID);
    }
    Core.FarmingLogger(Item.Name, quant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Item.Name, quant))) {
      Core.EnsureAccept(7551);
      this.Supplies("Unidentified 1", (item ?? null));
      this.Supplies("Unidentified 6", (item ?? null));
      this.Supplies("Unidentified 9", (item ?? null));
      this.Supplies("Unidentified 16", (item ?? null));
      this.Supplies("Unidentified 20", (item ?? null));
      Core.ResetQuest(7551);
      Core.DarkMakaiItem("Dark Makai Rune");
      Core.EnsureComplete(7551, Item.ID);
      this.SellVoucherOfNulgath(this.sellMemVoucher, item);
      Core.FarmingLogger(Item.Name, quant);
    }
  }
  SwindleBulk(quant = 1000) {
    if (Core.CheckInventory("Tainted Gem", quant)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Tainted Gem", quant);
    let questId = (((quant % 25) === 0) ? 7817 : 569);
    let cubeKillCount = (((quant % 25) === 0) ? 500 : 25);
    let snowGolemKillCount = (((quant % 25) === 0) ? 6 : 1);
    let attemptCount = 1;
    Core.AddDrop("Cubes", "Tainted Gem");
    Core.AddDrop(this.bagDrops);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Tainted Gem", quant))) {
      Core.EnsureAccept(questId);
      Core.KillMonster("boxes", "Fort2", "Left", "*", "Cubes", cubeKillCount, false, false);
      Core.KillMonster("mountfrost", "War", "Left", "Snow Golem", "Ice Cubes", snowGolemKillCount, false);
      Core.EnsureComplete(questId);
      Bot.Wait.ForPickup("Tainted Gem");
      Core.Logger(`Completed x${attemptCount++}`);
      if (Bot.Inventory.IsMaxStack("Tainted Gem")) {
        Core.Logger("Max Stack Hit.");
        break;
      } else {
        Core.Logger(`Tainted Gem: ${Bot.Inventory.GetQuantity("Tainted Gem")}/${quant}`);
      }
    }
  }
  FarmContractExchage(item = null, quant = 1) {
    if ((!Core.CheckInventory("Drudgen the Assistant") || (((item != null) && Core.CheckInventory(item, quant))))) {
      if (!Core.CheckInventory("Drudgen the Assistant")) {
        Core.Logger("Missing \u0022Drudgen the Assistant\u0022");
      }
      return;
    }
    let rewards = ["Tainted Gem", "Dark Crystal Shard", "Gem of Nulgath", "Blood Gem of the Archfiend"];
    Core.EquipClass(ClassType.Farm);
    Core.AddDrop(Core.QuestRewards(870));
    if ((item != null)) {
      let Reward = ((__c => __c == null ? null : __c.Rewards.Find((x => ((x != null) && (x.Name === item)))))(Core.EnsureLoad(870)));
      if ((Reward == null)) {
        Core.Logger(`Reward item "${item}" not found.`);
        return;
      }
      let rewardName = Reward.Name;
      Core.FarmingLogger(rewardName, ((quant > 1) ? quant : Reward.MaxStack));
      while ((!Bot.ShouldStop() && !Core.CheckInventory(rewardName, ((quant > 1) ? quant : Reward.MaxStack)))) {
        switch (Reward.Name) {
          case "Tainted Gem":
            this.Supplies("Diamond of Nulgath", 45, "Diamond of Nulgath");
            this.ContractExchange(ContractExchangeRewards.Tainted_Gem, ((quant > 1) ? quant : Reward.MaxStack));
            break;
          case "Dark Crystal Shard":
            this.Supplies("Diamond of Nulgath", 45, "Diamond of Nulgath");
            this.ContractExchange(ContractExchangeRewards.Dark_Crystal_Shard, ((quant > 1) ? quant : Reward.MaxStack));
            break;
          case "Gem of Nulgath":
            this.Supplies("Diamond of Nulgath", 45, "Diamond of Nulgath");
            this.ContractExchange(ContractExchangeRewards.Gem_of_Nulgath, ((quant > 1) ? quant : Reward.MaxStack));
            break;
          case "Blood Gem of the Archfiend":
            this.Supplies("Diamond of Nulgath", 45, "Diamond of Nulgath");
            this.ContractExchange(ContractExchangeRewards.Blood_Gem_of_the_Archfiend, ((quant > 1) ? quant : Reward.MaxStack));
            break;
        }
      }
    } else {
      for (const thing of __iter(rewards)) {
        let Reward = (((__c => __c == null ? null : __c.Rewards.Find((item => (item.Name === thing))))(Core.EnsureLoad(870))) ?? ({}));
        Core.FarmingLogger(Reward.Name, quant);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.Name, ((quant > 1) ? quant : Reward.MaxStack)))) {
          switch (Reward.Name) {
            case "Tainted Gem":
              this.Supplies("Diamond of Nulgath", 45, "Tainted Gem");
              this.ContractExchange(ContractExchangeRewards.Tainted_Gem, ((quant > 1) ? quant : Reward.MaxStack));
              break;
            case "Dark Crystal Shard":
              this.Supplies("Diamond of Nulgath", 45, "Dark Crystal Shard");
              this.ContractExchange(ContractExchangeRewards.Dark_Crystal_Shard, ((quant > 1) ? quant : Reward.MaxStack));
              break;
            case "Gem of Nulgath":
              this.Supplies("Diamond of Nulgath", 45, "Gem of Nulgath");
              this.ContractExchange(ContractExchangeRewards.Gem_of_Nulgath, ((quant > 1) ? quant : Reward.MaxStack));
              break;
            case "Blood Gem of the Archfiend":
              this.Supplies("Diamond of Nulgath", 45, "Blood Gem of the Archfiend");
              this.ContractExchange(ContractExchangeRewards.Blood_Gem_of_the_Archfiend, ((quant > 1) ? quant : Reward.MaxStack));
              break;
          }
        }
      }
    }
  }
  EmblemofNulgath(quant = 500) {
    if (Core.CheckInventory("Emblem of Nulgath", quant)) {
      return;
    }
    this.NationRound4Medal();
    Core.AddDrop("Fiend Seal", "Gem of Domination", "Emblem of Nulgath");
    Core.AddDrop(this.bagDrops);
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Emblem of Nulgath", quant);
    Core.RegisterQuests(4748);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Emblem of Nulgath", quant))) {
      Core.HuntMonster("shadowblast", "Shadowrise Guard", "Gem of Domination", false, false);
      Core.HuntMonster("shadowblast", "Legion Fenrir", "Fiend Seal", 25, false, false);
    }
  }
  NationRound4Medal() {
    if (Core.CheckInventory("Nation Round 4 Medal")) {
      Core.Logger("Medal 4 owned, no need to farm it");
      return;
    }
    for (const medal of __iter(["Nation Round 1 Medal", "Nation Round 2 Medal", "Nation Round 3 Medal", "Nation Round 4 Medal"])) {
      Core.AddDrop(medal);
      if (Core.CheckInventory(medal)) {
        Core.Logger(`"${medal}" owned.`);
      } else {
        switch (medal) {
          case "Nation Round 1 Medal":
            Core.EnsureAccept(4744);
            Core.HuntMonster("shadowblast", "Legion AirStrike", "Legion Rookie Defeated", 5);
            Core.HuntMonster("shadowblast", "Shadowrise Guard", "Shadowscythe Rookie Defeated", 5);
            Core.EnsureComplete(4744);
            break;
          case "Nation Round 2 Medal":
            Core.EnsureAccept(4745);
            Core.HuntMonster("shadowblast", "Legion Fenrir", "Legion Veteran Defeated", 7);
            Core.HuntMonster("shadowblast", "Doombringer", "Shadowscythe Veteran Defeated", 7);
            Core.EnsureComplete(4745);
            break;
          case "Nation Round 3 Medal":
            Core.EnsureAccept(4746);
            Core.HuntMonster("shadowblast", "Legion Cannon", "Legion Elite Defeated", 10);
            Core.HuntMonster("shadowblast", "Draconic Doomknight", "Shadowscythe Elite Defeated", 10);
            Core.EnsureComplete(4746);
            break;
          case "Nation Round 4 Medal":
            Core.EnsureAccept(4747);
            Core.HuntMonster("shadowblast", "Grimlord Boss", "Grimlord Vanquished");
            Core.EnsureComplete(4747);
            break;
        }
        Bot.Wait.ForPickup(medal);
        Core.Logger(`Medal ${medal} acquired`);
        Bot.Drops.Remove(medal);
      }
    }
  }
  VoucherItemTotemofNulgath(reward = VoucherItemTotem.Totem_of_Nulgath, quant = 0) {
    if (!Core.CheckInventory("Voucher of Nulgath (non-mem)")) {
      this.FarmVoucher(false, true);
    }
    (quant = ((quant === 0) ? (((reward === VoucherItemTotem.Totem_of_Nulgath) ? 100 : 1000)) : quant));
    let quest = Core.EnsureLoad(4778);
    let Reward = ((quest.Rewards || []).find((x => (x.ID === reward))) ?? null);
    if ((Reward == null)) {
      Core.Logger("Reward not found.");
      return;
    }
    for (const item of __iter(quest.Requirements.Concat(quest.Rewards))) {
      Core.AddDrop(item.ID);
    }
    Core.FarmingLogger(Reward.Name, quant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID, quant))) {
      Core.EnsureAccept(4778);
      this.EssenceofNulgath();
      if (!Bot.Quests.EnsureComplete(4778, Reward.ID)) {
        this.EssenceofNulgath(((Bot.Inventory.GetQuantity("Essence of Nulgath") < 100) ? (Bot.Inventory.GetQuantity("Essence of Nulgath") + 1) : 60));
        Core.EnsureComplete(4778, Reward.ID);
      }
      Bot.Wait.ForPickup(Reward.ID);
    }
  }
  EssenceofNulgath(quant = 60) {
    if (Core.CheckInventory("Essence of Nulgath", quant)) {
      return;
    }
    Core.AddDrop("Essence of Nulgath");
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("tercessuinotlim", "m2", "Left", "Dark Makai", "Essence of Nulgath", quant, false);
    Core.JumpWait();
  }
  NulgathLarvae(item = null, quant = 1) {
    const __self = this;
    let larvaeQuest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(2566)));
    if ((larvaeQuest == null)) {
      Core.Logger("Nulgath Larvae quest not found.");
      return;
    }
    if (((item != null) && Core.CheckInventory(item, quant))) {
      return;
    }
    let voucherQuest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(4778)));
    if ((voucherQuest == null)) {
      Core.Logger("Voucher quest not found.");
    }
    if ((item != null)) {
      let isValidItem = (larvaeQuest.Rewards || []).some((reward => ((reward != null) && (reward.Name.FormatForCompare() === item.FormatForCompare()))));
      if (!isValidItem) {
        Core.Logger(`${item} is not a valid drop from Nulgath Larvae quest.`);
        return;
      }
      FarmItem(larvaeQuest, voucherQuest, item, quant);
    } else {
      for (const reward of __iter((larvaeQuest.Rewards || []).filter((x => ((x != null) && !Core.CheckInventory(x.ID, x.MaxStack, false)))))) {
        FarmItem(larvaeQuest, voucherQuest, reward.Name, reward.MaxStack);
      }
    }
    function FarmItem(larvaeQuest, voucherQuest, item, quant) {
      (voucherQuest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(2566))));
      if ((voucherQuest == null)) {
        Core.Logger("Failed to load larvae quest (ID: 2566) after multiple attempts.");
        return;
      }
      let rewardItem = Core.InitializeWithRetries((() => ((voucherQuest.Rewards || []).find((x => ((x != null) && (x.Name === item)))) ?? null)));
      if ((rewardItem == null)) {
        Core.Logger(`Reward item '${item}' not found in larvae quest rewards.`);
        return;
      }
      let shouldFarm4778 = (((item != null) && (voucherQuest != null)) && (voucherQuest.Rewards || []).some((x => ((x != null) && (x.Name === item)))));
      Bot.Drops.Add("Mana Energy for Nulgath", item);
      Core.FarmingLogger(item, quant);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
        Core.EnsureAccept(2566);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("elemental", "Mana Golem", "Mana Energy for Nulgath", 10, false, false);
        Core.EquipClass(ClassType.Farm);
        while (((!Bot.ShouldStop() && !Core.CheckInventory(item, quant)) && Core.CheckInventory("Mana Energy for Nulgath"))) {
          Core.EnsureAccept(2566);
          Core.HuntMonster("elemental", "Mana Falcon", "Charged Mana Energy for Nulgath", 5, false);
          Core.EnsureComplete(2566);
          Bot.Wait.ForPickup((item ?? ""));
          if (((shouldFarm4778 && Core.CheckInventory("Voucher of Nulgath (non-mem)")) && Core.CheckInventory("Essence of Nulgath", 60))) {
            Core.EnsureAccept(4778);
            Core.EnsureCompleteMulti(4778, ((rewardItem?.ID) ?? -1));
            Bot.Wait.ForPickup(((rewardItem?.ID) ?? -1));
          }
        }
      }
    }
  }
  NulgathsRouletteofMisfortune(item, quant) {
    if ((item == null)) {
      return;
    }
    if (Core.CheckInventory(item, quant)) {
      return;
    }
    Core.FarmingLogger(item, quant);
    Core.AddDrop(item);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      Core.EnsureAccept(2566);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("elemental", "Mana Golem", "Mana Energy for Nulgath", 10, false, false);
      Core.EquipClass(ClassType.Farm);
      while (((!Bot.ShouldStop() && !Core.CheckInventory(item, quant)) && Core.CheckInventory("Mana Energy for Nulgath"))) {
        Core.EnsureAccept(2566);
        Core.HuntMonster("elemental", "Mana Falcon", "Charged Mana Energy for Nulgath", 5, false);
        Core.EnsureComplete(2566);
      }
    }
  }
  Supplies(item = null, quant = 1, UltraAlteon = false, KeepVoucher = false, AssistantDuring = false, ReturnItem = null, returnPolicyDuringSupplies = false, VoucherItemDuring = false, HydraChallenge = false) {
    let cboSell = null;
    let cboAlteon = null;
    let cboReturn = null;
    if (((item != null) && Core.CheckInventory(item, quant))) {
      return;
    }
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(2857)));
    if ((((item == null) && ((quest?.Rewards) != null)) && ((this.bagDrops || []).slice(0, -(11)) || []).every((drop => ((((quest.Rewards || []).find((r => (r.Name === drop))) ?? null) != null) && Core.CheckInventory(drop, reward.MaxStack)))))) {
      return;
    }
    Core.Logger("if Swindles is enabled, it will only accept the quest when it has the required Unis it needs");
    (this.sellMemVoucher = (Core.CBOBool("Nation_SellMemVoucher", null) && cboSell));
    (UltraAlteon = (UltraAlteon || ((Core.CBOBool("UltraAlteonForSupplies", null) && cboAlteon))));
    (returnPolicyDuringSupplies = (returnPolicyDuringSupplies || ((Core.CBOBool("Nation_ReturnPolicyDuringSupplies", null) && cboReturn))));
    if (KeepVoucher) {
      (this.sellMemVoucher = false);
    } else {
      if ((this.sellMemVoucher && (Bot.Player.Gold() >= 100000000))) {
        (this.sellMemVoucher = false);
      }
    }
    this.LogSuppliesConfig(item, quant, UltraAlteon, HydraChallenge, KeepVoucher, this.sellMemVoucher, AssistantDuring, returnPolicyDuringSupplies, ReturnItem);
    let quests = [2857];
    if (((item !== this.Uni(13)) && Core.CheckInventory(38261))) {
      (quests.push(9542));
    }
    if (Core.CheckInventory("Drudgen the Assistant")) {
      (quests.push(870));
    }
    Core.RegisterQuests([]);
    let drops = [];
    if ((item != null)) {
      (drops.push(item));
    }
    if ((ReturnItem != null)) {
      (drops.push(ReturnItem));
    }
    (drops.push(...(Core.QuestRewards(9542) || [])));
    (drops.push(...(this.SuppliesRewards || [])));
    if (this.sellMemVoucher) {
      (drops.push("Voucher of Nulgath"));
    }
    (drops.push("Relic of Chaos"));
    if (returnPolicyDuringSupplies) {
      (drops.push(...([this.Uni(1), this.Uni(6), this.Uni(9), this.Uni(16), this.Uni(20), "Receipt of Swindle"] || [])));
    }
    Core.AddDrop(Array.from(drops || []));
    Core.EquipClass(ClassType.Solo);
    if (((item == null) || (item === "All"))) {
      this.FarmAllSupplies(UltraAlteon, HydraChallenge, KeepVoucher, AssistantDuring, ReturnItem, returnPolicyDuringSupplies);
    } else {
      this.FarmSingleSupply(item, quant, UltraAlteon, HydraChallenge, KeepVoucher, AssistantDuring, ReturnItem, returnPolicyDuringSupplies, VoucherItemDuring);
    }
    Core.CancelRegisteredQuests();
  }
  FarmAllSupplies(UltraAlteon, HydraChallenge, KeepVoucher, AssistantDuring, ReturnItem, returnPolicyDuringSupplies) {
    for (const thing of __iter(this.SuppliesRewards)) {
      let rewards = Core.EnsureLoad(2857).Rewards;
      let rewardItem = rewards.Find((x => (x.Name === thing)));
      if ((rewardItem == null)) {
        continue;
      }
      if (((!UltraAlteon && !HydraChallenge) && ((Core.CheckInventory(this.CragName) || this.hasOBoNPet)))) {
        this.BambloozevsDrudgen(rewardItem.Name, rewardItem.MaxStack, KeepVoucher, AssistantDuring, ReturnItem, true);
        continue;
      }
      while ((!Bot.ShouldStop() && !Core.CheckInventory(rewardItem.ID, rewardItem.MaxStack))) {
        if (HydraChallenge) {
          this.KillHydra();
        } else {
          if (UltraAlteon) {
            Core.KillMonster("ultraalteon", "r10", "Left", "Ultra Chaos Alteon", "Relic of Chaos", false, false, ((Core.PublicDifficult === true) || !Core.PrivateRooms));
          } else {
            Core.KillEscherion("Relic of Chaos", false, true, ((Core.PublicDifficult === true) || !Core.PrivateRooms));
          }
        }
        this.SellVoucherOfNulgath(this.sellMemVoucher, null);
        this.AssistantDuringSupplies(AssistantDuring);
        this.DoSwindlesReturnArea(returnPolicyDuringSupplies, ReturnItem);
        this.HandleVoucherConversions(rewardItem.Name);
      }
    }
  }
  KillHydra() {
    if (!(String(Bot.Map.Name() || "").toLowerCase() === String("hydrachallenge" || "").toLowerCase())) {
      Core.Join("hydrachallenge", ((Core.PublicDifficult === true) || !Core.PrivateRooms));
    }
    let relics = Bot.Inventory.GetQuantity("Relic of Chaos");
    while ((!Bot.ShouldStop() && (Bot.Inventory.GetQuantity("Relic of Chaos") === relics))) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (!(String(Bot.Player.Cell() || "").toLowerCase() === String("h90" || "").toLowerCase())) {
        Core.Jump("h90", "Left");
        Bot.Wait.ForCellChange("h90");
      }
      Core.CanWeAggro();
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      }
      Bot.Sleep(500);
    }
  }
  FarmSingleSupply(item, quant, UltraAlteon, HydraChallenge, KeepVoucher, AssistantDuring, ReturnItem, returnPolicyDuringSupplies, VoucherItemDuring) {
    if (((!UltraAlteon && !HydraChallenge) && ((Core.CheckInventory(this.CragName) || this.hasOBoNPet)))) {
      this.BambloozevsDrudgen(item, quant, KeepVoucher, AssistantDuring, ReturnItem, true);
      return;
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      if (HydraChallenge) {
        this.KillHydra();
      } else {
        if (UltraAlteon) {
          Core.KillMonster("ultraalteon", "r10", "Left", "*", false, false, ((Core.PublicDifficult === true) || !Core.PrivateRooms));
        } else {
          Core.KillEscherion(false, true, ((Core.PublicDifficult === true) || !Core.PrivateRooms));
        }
      }
      this.SellVoucherOfNulgath(this.sellMemVoucher, item);
      this.AssistantDuringSupplies(AssistantDuring);
      this.DoSwindlesReturnArea(returnPolicyDuringSupplies, ReturnItem);
      if (VoucherItemDuring) {
        this.HandleVoucherConversions(item);
      }
    }
  }
  HandleVoucherConversions(item) {
    if ((!Core.CheckInventory("Voucher of Nulgath (non-mem)") || !Core.CheckInventory("Essence of Nulgath", 60))) {
      return;
    }
    let diamondsMaxed = Core.CheckInventory("Diamond of Nulgath", 1000);
    let totemsMaxed = Core.CheckInventory("Totem of Nulgath", 100);
    if (item.Equals("Diamond of Nulgath", StringComparison.OrdinalIgnoreCase)) {
      if ((diamondsMaxed && !totemsMaxed)) {
        Core.EnsureCompleteMulti(4778, 100, 5357);
      }
    } else {
      if (item.Equals("Totem of Nulgath", StringComparison.OrdinalIgnoreCase)) {
        if ((totemsMaxed && !diamondsMaxed)) {
          Core.EnsureCompleteMulti(4778, 1000, 6136);
        }
      } else {
        if (!totemsMaxed) {
          Core.EnsureCompleteMulti(4778, 100, 5357);
        } else {
          if (!diamondsMaxed) {
            Core.EnsureCompleteMulti(4778, 1000, 6136);
          }
        }
      }
    }
  }
  LogSuppliesConfig(item, quant, ultraAlteon, hydraChallenge, keepVoucher, sellMemVoucher, assistantDuring, returnPolicyDuringSupplies, returnItem) {
    const __self = this;
    function Flag(v) {
      return (v ? "True" : "False");
    }
    Core.Logger("[Supplies] =========================", "Supplies");
    Core.Logger(`Item      : ${(item ?? "All")} x${quant}`, "Supplies");
    Core.Logger(`Ultra     : ${Flag(ultraAlteon)}`, "Supplies");
    Core.Logger(`Hydra     : ${Flag(hydraChallenge)}`, "Supplies");
    Core.Logger(`Voucher K : ${Flag(keepVoucher)}`, "Supplies");
    Core.Logger(`Voucher S : ${Flag(sellMemVoucher)}`, "Supplies");
    Core.Logger(`Assist    : ${Flag(assistantDuring)}`, "Supplies");
    Core.Logger(`Return    : ${Flag(returnPolicyDuringSupplies)}`, "Supplies");
    Core.Logger(`Return It : ${(returnItem ?? "None")}`, "Supplies");
    Core.Logger("[Supplies] =========================", "Supplies");
  }
  SellVoucherOfNulgath(sellMemVoucher = true, item = null) {
    if ((!sellMemVoucher || (sellMemVoucher && (item === "Voucher of Nulgath")))) {
      return;
    }
    if (Core.CheckInventory("Voucher of Nulgath")) {
      Core.Jump("Enter", "Spawn");
      Core.SellItem("Voucher of Nulgath", true);
    }
  }
  AssistantDuringSupplies(assistDuring = true) {
    if (!assistDuring) {
      return;
    }
    if ((Bot.Player.Gold() >= 100000)) {
      Core.Jump("Enter", "Spawn");
      let quantityToBuy = Math.Min((Bot.Player.Gold() / 100000), 250);
      Core.EnsureAccept(2859);
      Core.BuyItem("yulgar", 41, "War-Torn Memorabilia", quantityToBuy);
      Core.EnsureCompleteMulti(2859, quantityToBuy);
    }
  }
  DoSwindlesReturnArea(returnPolicyActive, item = null) {
    if (!returnPolicyActive) {
      return;
    }
    if (!Core.CheckInventory([this.Uni(1), this.Uni(6), this.Uni(9), this.Uni(16), this.Uni(20)])) {
      return;
    }
    let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(7551)));
    if (((quest?.Rewards) == null)) {
      Core.DebugLogger(this, "Failed to load quest 7551 - quest or rewards are null");
      return;
    }
    if ((item != null)) {
      let preferred = ((quest.Rewards || []).find((r => (r.Name === item))) ?? null);
      if ((preferred == null)) {
        Core.DebugLogger(this, `Preferred item '${item}' not found in quest rewards`);
        return;
      }
      if (Core.CheckInventory(preferred.ID, preferred.MaxStack)) {
        Core.DebugLogger(this, `Preferred item '${item}' is already maxed (${Bot.Inventory.GetQuantity(preferred.Name)}/${preferred.MaxStack}) - skipping quest`);
        return;
      }
    } else {
      if ((quest.Rewards || []).every((r => Core.CheckInventory(r.ID, r.MaxStack)))) {
        Core.DebugLogger(this, "All quest rewards are already maxed - skipping quest");
        return;
      }
    }
    Core.EnsureAccept(7551);
    Core.ResetQuest(7551);
    Core.DarkMakaiItem("Dark Makai Rune");
    let reward = ((item != null) ? ((quest.Rewards || []).find((r => ((r.ID !== 57446) && (r.Name === item)))) ?? null) : ((quest.Rewards || []).find((r => ((r.ID !== 57446) && !Core.CheckInventory(r.ID, r.MaxStack)))) ?? null));
    if (!Bot.Quests.CanCompleteFullCheck(7551)) {
      Core.DebugLogger(this, "Quest 7551 cannot be completed - missing requirements");
      return;
    }
    if ((reward != null)) {
      Core.DebugLogger(this, `Completing quest with specific reward: ${reward.Name} (ID: ${reward.ID})`);
      Core.EnsureComplete(7551, reward.ID);
      Bot.Wait.ForQuestComplete(7551);
      Bot.Wait.ForPickup(reward.ID);
      return;
    }
    Core.EnsureComplete(7551, -1);
  }
  TheAssistant(item = null, quant = 1000, farmGold = true, Reward = SwindlesReturnReward.None) {
    let _returnSupplies = null;
    if (((item != null) && Core.CheckInventory(item, quant))) {
      return;
    }
    let Swindles = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(7551)));
    if ((Swindles == null)) {
      Core.Logger("Failed to load quest 7551, retrying...");
      Core.Sleep();
      /* [skipped: GotoStatement] */
    }
    let Assistant = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(2859)));
    if ((Assistant == null)) {
      Core.Logger("Failed to load quest 2859, retrying...");
      Core.Sleep();
      /* [skipped: GotoStatement] */
    }
    let selectedDrops = ((item != null) ? [item] : (this.bagDrops || []).slice(0, -(11)));
    Core.AddDrop(selectedDrops);
    Core.AddDrop("Receipt of Swindle");
    if ((Reward !== SwindlesReturnReward.None)) {
      Core.AddDrop(Reward);
    }
    if (((item != null) && (quant > 0))) {
      let reward = ((Assistant.Rewards || []).find((x => (x.Name === item))) ?? null);
      if ((reward != null)) {
        let maxStack = reward.MaxStack;
        (quant = ((quant > maxStack) ? maxStack : quant));
      } else {
        Core.Logger(`Reward item "${item}" not found.`);
      }
    }
    (this.returnPolicyDuringSupplies = Core.CBOBool("Nation_ReturnPolicyDuringSupplies", null));
    Core.Logger((this.returnPolicyDuringSupplies ? "Return Policy During Supplies: true" : "Return Policy During Supplies: false"));
    let rPDSuni = null;
    if (this.returnPolicyDuringSupplies) {
      (rPDSuni = [this.Uni(1), this.Uni(6), this.Uni(9), this.Uni(16), this.Uni(20)]);
      Core.AddDrop(rPDSuni);
      Core.AddDrop("Blood Gem of the Archfiend");
    }
    if ((this.returnPolicyDuringSupplies && (Reward !== SwindlesReturnReward.None))) {
      this.DoSwindlesReturnArea(this.returnPolicyDuringSupplies, String(String(Reward) || "").replaceAll("_", ""));
    }
    if ((item == null)) {
      Core.Logger("Assistant Item = null, maxing the important rewards.");
      for (const Thing of __iter(selectedDrops)) {
        let rewards = Core.EnsureLoad(2859).Rewards;
        let Item = rewards.Find((x => (x.Name === Thing)));
        if ((Item == null)) {
          continue;
        }
        Core.FarmingLogger(Item.Name, Item.MaxStack);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Item.Name, Item.MaxStack))) {
          this.LogMobItemQuant2(Item, Item.MaxStack);
          if (farmGold) {
            this.Farm.Gold(1000000);
          }
          Core.EnsureAccept(2859);
          Core.BuyItem("yulgar", 41, "War-Torn Memorabilia", 10);
          Core.EnsureCompleteMulti(2859);
          this.DoSwindlesReturnArea(this.returnPolicyDuringSupplies, String(String(Reward) || "").replaceAll("_", ""));
          if ((Core.CheckInventory("Voucher of Nulgath (non-mem)") && Core.CheckInventory("Essence of Nulgath", 60))) {
            let diamondsMaxed = Core.CheckInventory("Diamond of Nulgath", 1000);
            let totemsMaxed = Core.CheckInventory("Totem of Nulgath", 100);
            if ((((__c => __c == null ? null : __c.Equals("Diamond of Nulgath", StringComparison.OrdinalIgnoreCase))(item)) === true)) {
              if ((diamondsMaxed && !totemsMaxed)) {
                Core.EnsureCompleteMulti(4778, 5357);
              }
            } else {
              if ((((__c => __c == null ? null : __c.Equals("Totem of Nulgath", StringComparison.OrdinalIgnoreCase))(item)) === true)) {
                if ((totemsMaxed && !diamondsMaxed)) {
                  Core.EnsureCompleteMulti(4778, 6136);
                }
              } else {
                if (!totemsMaxed) {
                  Core.EnsureCompleteMulti(4778, 5357);
                } else {
                  if (!diamondsMaxed) {
                    Core.EnsureCompleteMulti(4778, 6136);
                  }
                }
              }
            }
          }
        }
      }
      Core.CancelRegisteredQuests();
    } else {
      Core.FarmingLogger(item, quant);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
        this.LogMobItemQuant(item, quant);
        if (farmGold) {
          this.Farm.Gold(1000000);
        }
        Core.EnsureAccept(2859);
        Core.BuyItem("yulgar", 41, "War-Torn Memorabilia", 10);
        Bot.Wait.ForItemBuy(40);
        Core.EnsureCompleteMulti(2859);
        this.DoSwindlesReturnArea(this.returnPolicyDuringSupplies, String(String(Reward) || "").replaceAll("_", ""));
        if ((Core.CheckInventory("Voucher of Nulgath (non-mem)") && Core.CheckInventory("Essence of Nulgath", 60))) {
          let diamondsMaxed = Core.CheckInventory("Diamond of Nulgath", 1000);
          let totemsMaxed = Core.CheckInventory("Totem of Nulgath", 100);
          if ((((__c => __c == null ? null : __c.Equals("Diamond of Nulgath", StringComparison.OrdinalIgnoreCase))(item)) === true)) {
            if ((diamondsMaxed && !totemsMaxed)) {
              Core.EnsureCompleteMulti(4778, 5357);
            }
          } else {
            if ((((__c => __c == null ? null : __c.Equals("Totem of Nulgath", StringComparison.OrdinalIgnoreCase))(item)) === true)) {
              if ((totemsMaxed && !diamondsMaxed)) {
                Core.EnsureCompleteMulti(4778, 6136);
              }
            } else {
              if (!totemsMaxed) {
                Core.EnsureCompleteMulti(4778, 5357);
              } else {
                if (!diamondsMaxed) {
                  Core.EnsureCompleteMulti(4778, 6136);
                }
              }
            }
          }
        }
      }
    }
    if ((this.returnPolicyDuringSupplies && (Reward !== SwindlesReturnReward.None))) {
      Bot.Quests.UnregisterQuests(7551);
    }
  }
  LogMobItemQuant(item, quant) {
    if (!Core.CheckInventory(item)) {
      return;
    }
    let startQuant = Bot.Inventory.GetQuantity(item);
    Core.Sleep(1500);
    let currentQuant = Bot.Inventory.GetQuantity(item);
    if (((currentQuant !== startQuant) || (currentQuant > startQuant))) {
      Core.FarmingLogger(item, quant);
      Core.Sleep(1500);
    }
  }
  LogMobItemQuant2(item, quant = 1) {
    if (!Core.CheckInventory(item.Name)) {
      return;
    }
    let startQuant = item.Quantity;
    Core.Sleep(1500);
    let currentQuant = item.Quantity;
    if ((currentQuant > startQuant)) {
      Core.FarmingLogger(item.Name, ((quant > 1) ? item.MaxStack : 1));
      Core.Sleep(1500);
    }
  }
  BambloozevsDrudgen(item = null, quant = 1, KeepVoucher = false, AssistantDuring = false, ReturnItem = null, CamefromSupplies = false) {
    let _returnSupplies = null;
    let _sellMemVoucher = null;
    if (Core.CheckInventory(item, quant)) {
      Core.Logger(`${item} x${quant} already owned.`);
      return;
    }
    Core.AddDrop("Relic of Chaos", "Tainted Core");
    Core.AddDrop(((!(item) || String(item).trim().length === 0) ? this.bagDrops : [item]));
    let returnPolicyDuringSupplies = (Core.CBOBool("Nation_ReturnPolicyDuringSupplies", null) && (_returnSupplies === true));
    let sellMemVoucher = (Core.CBOBool("Nation_SellMemVoucher", null) && (_sellMemVoucher === true));
    let HasLogged = false;
    if (!CamefromSupplies) {
      Core.Logger(`Bamblooze mode → Item: ${(item ?? "All")} | Keep:${KeepVoucher} Assist:${AssistantDuring}`);
    }
    this.SellVoucherOfNulgath(sellMemVoucher, item);
    if (returnPolicyDuringSupplies) {
      Core.AddDrop(this.Uni(1), this.Uni(6), this.Uni(9), this.Uni(16), this.Uni(20));
    }
    let rewardItemIds = ({});
    let rewards = (Core.InitializeWithRetries((() => Core.EnsureLoad(2857).Rewards)) ?? []);
    let itemBase = rewards.Find((x => ((x != null) && (x.Name === item))));
    if (!(!(item) || String(item).trim().length === 0)) {
      Core.FarmingLogger(item, quant);
    }
    let QuestToRegister = [];
    if (Core.CheckInventory(this.CragName)) {
      (QuestToRegister.push(...([609] || [])));
    }
    if (this.hasOBoNPet) {
      Core.AddDrop("Tainted Soul");
      (QuestToRegister.push((Core.CheckInventory(4809) ? 599 : 2561)));
    }
    if (Core.CheckInventory(38261)) {
      (QuestToRegister.push(9542));
    }
    (QuestToRegister = []);
    Core.RegisterQuests([]);
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      Core.KillMonster("evilmarsh", "End", "Left", "Tainted Elemental", false);
      this.SellVoucherOfNulgath(sellMemVoucher, item);
      Bot.Sleep(500);
      this.AssistantDuringSupplies(AssistantDuring);
      Bot.Sleep(500);
      if ((ReturnItem != null)) {
        this.DoSwindlesReturnArea(returnPolicyDuringSupplies, ReturnItem);
      }
      Bot.Sleep(500);
      let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(7551)));
      if ((quest != null)) {
        if ((quest.Rewards || []).every((x => (Bot.Inventory.GetQuantity(x.ID) >= x.MaxStack)))) {
          if ((!HasLogged && returnPolicyDuringSupplies)) {
            (HasLogged = true);
          }
        }
        Bot.Sleep(500);
        if (((returnPolicyDuringSupplies && (((item === "Diamond of Nulgath") || (item == null)))) && !Core.CheckInventory("Diamond of Nulgath", 1000))) {
          this.CragsThirst();
        }
        Bot.Sleep(500);
        if ((Core.CheckInventory("Voucher of Nulgath (non-mem)") && Core.CheckInventory("Essence of Nulgath", 60))) {
          let diamondsMaxed = Core.CheckInventory("Diamond of Nulgath", 1000);
          let totemsMaxed = Core.CheckInventory("Totem of Nulgath", 100);
          if ((((__c => __c == null ? null : __c.Equals("Diamond of Nulgath", StringComparison.OrdinalIgnoreCase))(item)) === true)) {
            if ((diamondsMaxed && !totemsMaxed)) {
              Core.EnsureCompleteMulti(4778, 5357);
            }
          } else {
            if ((((__c => __c == null ? null : __c.Equals("Totem of Nulgath", StringComparison.OrdinalIgnoreCase))(item)) === true)) {
              if ((totemsMaxed && !diamondsMaxed)) {
                Core.EnsureCompleteMulti(4778, 6136);
              }
            } else {
              if (!totemsMaxed) {
                Core.EnsureCompleteMulti(4778, 5357);
              } else {
                if (!diamondsMaxed) {
                  Core.EnsureCompleteMulti(4778, 6136);
                }
              }
            }
          }
        }
      } else {
        Core.Logger("Failed to load quest 7551.");
        Core.Sleep();
        /* [skipped: GotoStatement] */
      }
      Bot.Sleep(500);
    }
    (HasLogged = false);
  }
  AssistingDrudgen(item = "Any", quant = 1) {
    if ((((Core.CheckInventory(item, quant) || !Core.CheckInventory("Drudgen the Assistant")) || !Core.CheckInventory("Twin Blade of Nulgath")) || !Bot.Player.IsMember())) {
      return;
    }
    if (!Bot.Quests.IsAvailable(3826)) {
      Core.Logger("Quest \u0022Seal of Light\u0022[Daily] is not available yet today.");
      return;
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      Core.EnsureAccept(5816);
      Core.HuntMonster("willowcreek", "Hidden Spy", "The Secret 1", false);
      this.EssenceofNulgath(20);
      this.ApprovalAndFavor(50, 50);
      Core.KillMonster("boxes", "Fort2", "Left", "*", "Cubes", 50, false);
      Core.KillMonster("shadowblast", "r13", "Left", "*", "Fiend Seal", 10, false);
      Bot.Quests.UpdateQuest(3824);
      if ((Bot.Quests.IsAvailable(3826) && !Core.CheckInventory(25026))) {
        Core.EnsureAccept(3826);
        Core.HuntMonster("alteonbattle", "Ultra Chaos Alteon", "Seal of Light");
        Core.EnsureComplete(3826);
      }
      Core.EnsureComplete(5816);
    }
  }
  FeedtheFiend(item = "Fiend Token", quant = 30) {
    if ((Core.CheckInventory(item, quant) || !Core.IsMember)) {
      return;
    }
    Core.AddDrop(item);
    Bot.Quests.UpdateQuest(2215);
    Core.RegisterQuests(3053);
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
      this.FarmDiamondofNulgath(1);
      Core.HuntMonster("lair", "Red Dragon", "Dragon Fiend Gem", 13, false);
      Core.KillMonster("battleunderd", "r5", "Left", "Glacial Horror", "Glacial Bones", 3, false);
      Core.HuntMonster("dreammaze", "Screamfeeder", "Screamfeeder Heart", false);
    }
    Bot.Wait.ForPickup(item);
    Core.CancelRegisteredQuests();
  }
  VoidKnightSwordQuest(item = null, quant = 1) {
    if (((((item != null) && Core.CheckInventory(item, quant))) || (!Core.CheckInventory([38275, 38254], true)))) {
      return;
    }
    Core.AddDrop(this.bagDrops);
    if ((item != null)) {
      Core.AddDrop(item);
    }
    if ((item == null)) {
      let questId = (Core.CheckInventory(38275) ? 5662 : 5659);
      Core.AddDrop(Core.QuestRewards(questId));
      let quest = Bot.Quests.EnsureLoad(questId);
      if ((quest == null)) {
        Core.Logger(`Failed to load quest ${questId} for VoidKnightSwordQuest.`);
        return;
      }
      for (const Reward of __iter(quest.Rewards)) {
        if (Core.CheckInventory(Reward.ID, Reward.MaxStack)) {
          continue;
        }
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID, Reward.MaxStack))) {
          Core.EnsureAccept(questId);
          Core.EquipClass(ClassType.Solo);
          Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
          Core.HuntMonster("mobius", "Slugfit", "Slugfit Horn", 5);
          Core.HuntMonster("faerie", "Aracara", "Aracara Silk");
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Makai Fang", 5);
          Core.HuntMonster("hydra", "Fire Imp", "Imp Flame", 3, false);
          Core.HuntMonster("battleunderc", "Crystalized Jellyfish", "Aquamarine of Nulgath", 3, false);
          Core.EnsureComplete(questId);
        }
      }
    } else {
      Core.FarmingLogger(item, quant);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
        Core.EnsureAccept((Core.CheckInventory(38275) ? 5662 : 5659));
        Core.EquipClass(ClassType.Solo);
        Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
        Core.HuntMonster("mobius", "Slugfit", "Slugfit Horn", 5);
        Core.HuntMonster("faerie", "Aracara", "Aracara Silk");
        Core.EquipClass(ClassType.Farm);
        Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Makai Fang", 5);
        Core.HuntMonster("hydra", "Fire Imp", "Imp Flame", 3, false);
        Core.HuntMonster("battleunderc", "Crystalized Jellyfish", "Aquamarine of Nulgath", 3, false);
        Core.EnsureComplete((Core.CheckInventory(38275) ? 5662 : 5659));
      }
    }
  }
  DiamondExchange(farmDiamond = true) {
    if (((((!Core.CheckInventory("Diamond of Nulgath", 15) && !farmDiamond)) || !Core.CheckInventory(this.CragName)) || Core.CheckInventory(this.Uni(13), 13))) {
      return;
    }
    Core.AddDrop("Diamond of Nulgath");
    if (farmDiamond) {
      if ((this.hasOBoNPet || Core.CheckInventory(this.CragName))) {
        this.BambloozevsDrudgen("Diamond of Nulgath", 15);
      }
    }
    Core.EquipClass(ClassType.Farm);
    while (((!Bot.ShouldStop() && Core.CheckInventory("Diamond of Nulgath", 15)) && !Core.CheckInventory(this.Uni(13), 13))) {
      Core.ResetQuest(869);
      Core.DarkMakaiItem("Dark Makai Sigil");
      Core.EnsureCompleteMulti(869);
    }
    (Bot.Options.AttackWithoutTarget = false);
  }
  ContractExchange(rewardEnum, quant, farmUni13 = true) {
    let reward = String(String(rewardEnum) || "").replaceAll("_", " ");
    if ((((!Core.CheckInventory(this.Uni(13)) && !farmUni13)) || !Core.CheckInventory("Drudgen the Assistant"))) {
      if ((!Core.CheckInventory(this.Uni(13)) && !farmUni13)) {
        Core.Logger(`${farmUni13} is probably set to false, please have a dev change it`);
      }
      if (!Core.CheckInventory("Drudgen the Assistant")) {
        Core.Logger("Missing \u0022Drudgen the Assistant\u0022");
      }
      return;
    }
    Core.AddDrop(this.bagDrops);
    Core.EquipClass(ClassType.Solo);
    Core.Logger(`Reward Chosen: ${reward} [${rewardEnum}]`);
    Core.FarmingLogger(reward, quant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(reward, quant))) {
      if ((farmUni13 && !Core.CheckInventory(this.Uni(13)))) {
        this.FarmUni13(3);
      }
      Core.ResetQuest(870);
      Core.KillMonster("tercessuinotlim", "m4", "Top", "Shadow of Nulgath", false);
      Core.EnsureComplete(870, rewardEnum);
    }
  }
  DirtyDeedsDoneDirtCheap(quant = 1000, SRoE = false, SRoEItems = null) {
    Core.AddDrop("Emerald Pickaxe", "Seraphic Grave Digger Spade", "Unidentified 10", "Receipt of Swindle", "Blood Gem of the Archfiend", "Dark Crystal Shard", "Gem of Nulgath", "Tainted Gem", "Totem of Nulgath");
    Core.EquipClass(ClassType.Solo);
    Core.KillEscherion("Emerald Pickaxe");
    Core.KillMonster("legioncrypt", "r1", "Top", "Gravedigger", "Seraphic Grave Digger Spade", false);
    let itemsToBuy = null;
    if (SRoE) {
      let shopItems = [];
      let buyAll = (((SRoEItems?.Length) === 1) && SRoEItems[0].Equals("All", StringComparison.OrdinalIgnoreCase));
      let selectedSet = null;
      if ((!buyAll && ((SRoEItems?.Length) > 0))) {
        (selectedSet = []);
      }
      let build = [];
      for (const item of __iter(shopItems)) {
        if ((item == null)) {
          continue;
        }
        if (!(this._sroeValidSet || []).includes(item.Name)) {
          continue;
        }
        if ((!buyAll && (((selectedSet == null) || !(selectedSet || []).includes(item.Name))))) {
          continue;
        }
        (build.push(item));
      }
      if ((build.length > 0)) {
        (itemsToBuy = []);
      }
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Unidentified 10", quant))) {
      Core.EnsureAccept(7818);
      Core.HuntMonster("towerofdoom10", "Slugbutter", "Slugbutter Digging Advice", true, false);
      Core.HuntMonster("crownsreach", "Chaos Tunneler", "Chaotic Tunneling Techniques", 2, false);
      Core.HuntMonster("downward", "Crystal Mana Construct", "Crystalized Corporate Digging Secrets", 3, false);
      Core.EnsureComplete(7818);
      Core.FarmingLogger("Unidentified 10", quant);
      if (((!SRoE || (itemsToBuy == null)) || (itemsToBuy.length === 0))) {
        continue;
      }
      if ((Bot.Inventory.GetQuantity("Unidentified 10") < 1000)) {
        continue;
      }
      let allMaxed = true;
      for (const item of __iter(itemsToBuy)) {
        if ((item == null)) {
          continue;
        }
        let buyQty = Core.MaxBuyQuant("tercessuinotlim", 1951, item);
        let currentQty = Bot.Inventory.GetQuantity(item.ID);
        (buyQty = Math.Min(buyQty, (item.MaxStack - currentQty)));
        if ((buyQty <= 0)) {
          continue;
        }
        (allMaxed = false);
        Core.Logger(`Buying ${buyQty}x ${item.Name}`);
        Core.BuyItem("tercessuinotlim", 1951, item.ID, buyQty, item.ShopItemID);
      }
      if (allMaxed) {
        Core.Logger("All selected SRoE items maxed. Disabling SRoE.");
        (SRoE = false);
      }
    }
  }
  FarmUni13(quant = 13) {
    if (Core.CheckInventory(this.Uni(13), quant)) {
      return;
    }
    Core.AddDrop(this.Uni(13));
    (quant = ((quant > 13) ? 13 : quant));
    if (Core.CheckInventory(this.CragName)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(this.Uni(13), quant))) {
        this.DiamondExchange();
      }
    }
    this.NewWorldsNewOpportunities(this.Uni(13), quant);
    this.VoidKnightSwordQuest(this.Uni(13), quant);
    this.Supplies(this.Uni(13), quant);
  }
  FarmUni10(quant = 1000) {
    if (Core.CheckInventory("Unidentified 10", quant)) {
      return;
    }
    Core.AddDrop("Unidentified 10");
    if ((this.hasOBoNPet || Core.CheckInventory(this.CragName))) {
      this.BambloozevsDrudgen("Unidentified 10", quant);
    }
    this.DirtyDeedsDoneDirtCheap(quant);
  }
  FarmDarkCrystalShard(quant = 1000) {
    if (Core.CheckInventory("Dark Crystal Shard", quant)) {
      return;
    }
    Core.AddDrop("Dark Crystal Shard");
    this.FarmContractExchage("Dark Crystal Shard", quant);
    this.NewWorldsNewOpportunities("Dark Crystal Shard", quant);
    if (Core.CheckInventory(this.CragName)) {
      this.Supplies("Dark Crystal Shard", quant, "Dark Crystal Shard");
    }
    this.VoidKnightSwordQuest("Dark Crystal Shard", quant);
    this.Supplies("Dark Crystal Shard", quant, "Dark Crystal Shard");
    this.EssenceofDefeatReagent(quant);
  }
  FarmDiamondofNulgath(quant = 1000) {
    if (Core.CheckInventory("Diamond of Nulgath", quant)) {
      return;
    }
    Core.AddDrop("Diamond of Nulgath");
    while ((((!Bot.ShouldStop() && !Core.CheckInventory("Diamond of Nulgath", quant)) && Core.CheckInventory(this.CragName)) && Core.CheckInventory(this.Uni(10), 100))) {
      this.CragsThirst(quant);
    }
    if (Core.CheckInventory(this.CragName)) {
      this.Supplies("Diamond of Nulgath", quant, "Diamond of Nulgath");
    }
    this.VoidKnightSwordQuest("Diamond of Nulgath", quant);
    this.Supplies("Diamond of Nulgath", quant, "Diamond of Nulgath");
  }
  FarmFiendToken(quant = 30) {
    if (Core.CheckInventory("Fiend Token", quant)) {
      return;
    }
    this.VoidKnightSwordQuest("Fiend Token", quant);
    this.AssistingDrudgen("Fiend Token", quant);
    this.FeedtheFiend();
  }
  FarmGemofNulgath(quant = 1000) {
    if (Core.CheckInventory("Gem of Nulgath", quant)) {
      return;
    }
    Core.AddDrop("Gem of Nulgath");
    this.FarmContractExchage("Gem of Nulgath", quant);
    if (Core.CheckInventory(this.CragName)) {
      this.Supplies("Gem of Nulgath", quant, "Gem of Nulgath");
    }
    this.VoidKnightSwordQuest("Gem of Nulgath", quant);
    this.Supplies("Gem of Nulgath", quant, "Gem of Nulgath");
  }
  FarmBloodGem(quant = 100, HydraLevel = 85) {
    if (Core.CheckInventory("Blood Gem of the Archfiend", quant)) {
      return;
    }
    Core.AddDrop("Blood Gem of the Archfiend");
    this.FarmContractExchage("Blood Gem of the Archfiend", quant);
    this.NewWorldsNewOpportunities("Blood Gem of the Archfiend", quant);
    this.VoidKnightSwordQuest("Blood Gem of the Archfiend", quant);
    this.BloodyChaos(quant, true, HydraLevel);
    this.KisstheVoid(quant);
  }
  FarmTaintedGem(quant = 1000) {
    if (Core.CheckInventory("Tainted Gem", quant)) {
      return;
    }
    Core.AddDrop("Tainted Gem");
    this.FarmContractExchage("Tainted Gem", quant);
    if (Core.CheckInventory(this.CragName)) {
      this.Supplies("Tainted Gem", quant, "Tainted Gem");
    }
    this.ForgeTaintedGems(quant);
    this.Supplies("Tainted Gem", quant, "Tainted Gem");
  }
  DragonSlayerReward() {
    if (Core.isCompletedBefore(169)) {
      return;
    }
    let questIds = [165, 166, 167, 168, 169];
    let questMonsterNames = ["Water Draconian", "Bronze Draconian", "Golden Draconian", "Red Dragon", "Water Draconian"];
    let questClasses = [ClassType.Farm, ClassType.Farm, ClassType.Farm, ClassType.Solo, ClassType.Farm];
    for (let i = 0; (i < questIds.length); i++) {
      let questId = questIds[i];
      let monsterName = questMonsterNames[i];
      let questClass = questClasses[i];
      if (Core.isCompletedBefore(questId)) {
        continue;
      }
      Core.EquipClass(questClass);
      Core.HuntMonsterQuest(questId, "lair", monsterName);
    }
  }
  FarmTotemofNulgath(quant = 100) {
    if (Core.CheckInventory("Totem of Nulgath", quant)) {
      return;
    }
    if (Core.CheckInventory(this.CragName)) {
      this.Deal(0, quant);
    }
    this.NewWorldsNewOpportunities("Totem of Nulgath", quant);
    this.TotemsViaTaros(quant);
  }
  TotemsViaTaros(quant = 100) {
    if (Core.CheckInventory("Totem of Nulgath", quant)) {
      return;
    }
    if ((Core.IsMember && !Core.CheckInventory("Purified Claymore of Destiny"))) {
      Core.Logger("Player is a member, we\u0027ll use the better farming method for the \u0022Taro\u0027s Manslayer\u0022, first we need to get some prereqs.");
      this.Farm.GoodREP();
      this.GetPCoD();
    }
    Core.AddDrop("Totem of Nulgath");
    if (!Bot.Quests.HasBeenCompleted(9541)) {
      Core.ChainComplete(9541);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Totem of Nulgath", quant))) {
      Core.EnsureAccept(726);
      this.EssenceofNulgath(25);
      if ((Core.IsMember && !Core.CheckInventory(538))) {
        Core.EnsureAccept(1111);
        this.FarmGemofNulgath(10);
        Core.ResetQuest(7551);
        Core.DarkMakaiItem("Dark Makai Rune");
        Core.EnsureComplete(1111, 538);
        Bot.Wait.ForQuestComplete(1111);
        Bot.Wait.ForPickup(538);
      } else {
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("tercessuinotlim", "Taro Blademaster", "Taro\u0027s Manslayer", false);
      }
      Core.EnsureComplete(726);
      Bot.Wait.ForQuestComplete(726);
      Bot.Wait.ForPickup("Totem of Nulgath");
    }
    Core.CancelRegisteredQuests();
  }
  Deal(GemQuant = 0, TotemQuant = 0) {
    const __self = this;
    if (!Core.CheckInventory(this.CragName)) {
      Core.Logger(`Missing ${this.CragName} cannot continue`);
      return;
    }
    this.DragonSlayerReward();
    this.GetPCoD();
    Core.AddDrop("Gem of Nulgath", "Totem of Nulgath");
    function FarmItem(itemName, quant, rewardID) {
      if ((quant <= 0)) {
        return;
      }
      Core.FarmingLogger(itemName, quant);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(itemName, quant))) {
        Core.EnsureAccept(4777);
        __self.Supplies("Unidentified 3", "Blood Gem of the Archfiend");
        __self.FarmBloodGem(2);
        __self.FarmUni10(30);
        Core.EnsureComplete(4777, rewardID);
        Bot.Wait.ForPickup(itemName);
      }
    }
    FarmItem("Gem of Nulgath", GemQuant, 6136);
    FarmItem("Totem of Nulgath", TotemQuant, 5357);
  }
  GetPCoD() {
    if (Core.CheckInventory("Purified Claymore of Destiny")) {
      return;
    }
    Core.AddDrop("Purified Claymore of Destiny");
    this.Farm.Experience(15);
    this.Farm.GoodREP(8);
    Core.EnsureAccept(548);
    Core.HuntMonster("battleundera", "Undead Berserker", "Warrior Claymore Blade", false);
    Core.EnsureComplete(548);
  }
  BloodyChaos(quant = 100, relic = false, HydraLevel = 85, Endless = false) {
    if ((Bot.Player.Level() < 80)) {
      return;
    }
    if ((!Endless && Core.CheckInventory("Blood Gem of the Archfiend", quant))) {
      return;
    }
    Core.AddDrop("Blood Gem of the Archfiend", "Hydra Scale Piece");
    if (relic) {
      Core.AddDrop(this.BloodyChaosSupplies);
    }
    Core.FarmingLogger("Blood Gem of the Archfiend", quant);
    Core.RegisterQuests((relic ? [7816, 2857] : [7816]));
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && ((Endless || !Core.CheckInventory("Blood Gem of the Archfiend", quant))))) {
      Core.KillEscherion("Escherion\u0027s Helm", false);
      Core.KillVath("Shattered Legendary Sword of Dragon Control", false);
      Core.HuntMonster("hydrachallenge", `Hydra Head ${HydraLevel}`, "Hydra Scale Piece", 200, false);
    }
    Core.CancelRegisteredQuests();
  }
  CragsThirst(quant = 1000) {
    if (((!Core.CheckInventory(this.CragName) || Core.CheckInventory("Diamond of Nulgath", quant)) || !Core.CheckInventory(this.Uni(10), 100))) {
      return;
    }
    Bot.Log("Doing crags thirst");
    while (((!Bot.ShouldStop() && Core.CheckInventory(this.Uni(10), 100)) && !Core.CheckInventory("Diamond of Nulgath", quant))) {
      Core.ResetQuest(600);
      Core.EnsureAccept(600);
      Core.DarkMakaiItem("Dark Makai Rune");
      Core.EnsureComplete(600);
      Bot.Wait.ForQuestComplete(600);
      Bot.Wait.ForPickup("Diamond of Nulgath");
    }
  }
  KisstheVoid(quant = 100, betrayalBlade = null, KeepVoucher = false) {
    let _returnSupplies = null;
    if (((betrayalBlade == null) ? Core.CheckInventory("Blood Gem of the Archfiend", quant) : Core.CheckInventory(betrayalBlade))) {
      return;
    }
    Core.AddDrop((betrayalBlade ?? "Tendurrr The Assistant"), "Fragment of Chaos", "Blood Gem of the Archfiend", "Broken Betrayal Blade");
    Core.EquipClass(ClassType.Farm);
    if ((betrayalBlade == null)) {
      Core.FarmingLogger("Blood Gem of the Archfiend", quant);
    } else {
      Core.FarmingLogger(betrayalBlade, 1);
    }
    Core.Logger("if Swindles is enabled, it will only accept the quest when it has the required Unis it needs");
    let returnPolicyDuringSupplies = (Core.CBOBool("Nation_ReturnPolicyDuringSupplies", null) && (_returnSupplies === true));
    Core.Logger((`Do Return Policy?: ${returnPolicyDuringSupplies}\n` + `Sell Voucher of Nulgath: ${this.sellMemVoucher}`));
    Core.AddDrop(Array.from(this.SuppliesRewards.Concat((this.sellMemVoucher ? ["Voucher of Nulgath"] : Enumerable.Empty())).Append("Relic of Chaos").Concat((returnPolicyDuringSupplies ? [this.Uni(1), this.Uni(6), this.Uni(9), this.Uni(16), this.Uni(20), "Receipt of Swindle"] : Enumerable.Empty())) || []));
    Core.RegisterQuests(2857);
    while ((!Bot.ShouldStop() && (((betrayalBlade == null) ? !Core.CheckInventory("Blood Gem of the Archfiend", quant) : !Core.CheckInventory(betrayalBlade))))) {
      Core.EnsureAccept(3743);
      if (!Core.CheckInventory("Tendurrr The Assistant")) {
        Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Tendurrr The Assistant", false, false);
        Core.JumpWait();
      }
      Core.KillMonster("blindingsnow", "r17", "Left", "*", "Fragment of Chaos", 80, false);
      Core.KillMonster("evilwarnul", "r13", "Left", "Legion Fenrir", "Broken Betrayal Blade", 8, false);
      Core.EnsureComplete(3743);
      Bot.Wait.ForQuestComplete(3743);
      let itemToPickup = (betrayalBlade ?? "Blood Gem of the Archfiend");
      Bot.Wait.ForDrop(itemToPickup);
      Bot.Wait.ForPickup(itemToPickup);
      this.SellVoucherOfNulgath((KeepVoucher || this.sellMemVoucher), itemToPickup);
      if (!Core.CheckInventory("Blood Gem of the Archfiend", 100)) {
        this.DoSwindlesReturnArea(returnPolicyDuringSupplies, "Blood Gem of the Archfiend");
      }
      if (((Core.CheckInventory("Voucher of Nulgath (non-mem)") && Core.CheckInventory("Essence of Nulgath", 60)) && ((!Core.CheckInventory("Diamond of Nulgath", 1000) || !Core.CheckInventory("Totem of Nulgath", 100))))) {
        Core.EnsureCompleteMulti(4778, (!Core.CheckInventory("Diamond of Nulgath", 1000) ? 1000 : 100), (!Core.CheckInventory("Diamond of Nulgath", 1000) ? 6136 : 5357));
      }
      if ((betrayalBlade == null)) {
        if (Bot.Inventory.IsMaxStack(itemToPickup)) {
          Core.Logger("Max Stack Hit.");
        } else {
          Core.FarmingLogger(itemToPickup, quant);
        }
      }
    }
  }
  GemStoneReceiptOfNulgath(quant = 10) {
    let demandingApprovalQuest = 4917;
    let receiptOfNulgathQuest = 4924;
    let receiptItemId = 33451;
    if (!Core.IsMember) {
      Core.Logger("This quest requires membership to be able to accept it.");
      return;
    }
    if (Core.CheckInventory("Gemstone Receipt of Nulgath", quant)) {
      return;
    }
    Core.AddDrop("Gemstone Receipt of Nulgath", "Receipt of Nulgath");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Gemstone Receipt of Nulgath", quant))) {
      Core.EnsureAccept(demandingApprovalQuest);
      this.FarmUni13(3);
      this.Farm.VampireREP();
      if (!Core.CheckInventory(receiptItemId)) {
        this.DwoboCoin(100);
        Core.BuyItem("crashedruins", 1212, receiptItemId);
      }
      Core.EnsureAccept(receiptOfNulgathQuest);
      this.ApprovalAndFavor(0, 100);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("Extinction", "Control Panel", "Coal", 15, false, false);
      this.DwoboCoin(10);
      this.EssenceofNulgath(10);
      this.Farm.Gold(1500000);
      Core.BuyItem("Tercessuinotlim", 68, "Blade of Affliction");
      Core.EnsureComplete(receiptOfNulgathQuest);
      Bot.Wait.ForPickup("Receipt of Nulgath");
      this.FarmVoucher(true, true);
      this.FarmVoucher(false, true);
      this.EssenceofNulgath(100);
      this.FarmTotemofNulgath(1);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("ShadowfallWar", "Bonemuncher", "Ultimate Darkness Gem", 5, false);
      Core.EnsureComplete(demandingApprovalQuest);
      Bot.Wait.ForPickup("Gemstone Receipt of Nulgath");
    }
  }
  DwoboCoin(quant) {
    if (Core.CheckInventory("Dwobo Coin", quant)) {
      return;
    }
    Core.FarmingLogger("Dwobo Coin", quant);
    Core.RegisterQuests((Core.IsMember ? 4798 : 4797));
    Core.AddDrop("Dwobo Coin");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Dwobo Coin", quant))) {
      let unluckyExplorerCount = (Core.IsMember ? 8 : 10);
      let spacetimeAnomalyCount = (Core.IsMember ? 5 : 7);
      Core.KillMonster("crashruins", "r2", "Left", "Unlucky Explorer", "Ancient Treasure", unluckyExplorerCount, false);
      Core.KillMonster("crashruins", "r2", "Left", "Spacetime Anomaly", "Pieces of Future Tech", spacetimeAnomalyCount, false);
      Core.HuntMonster("crashruins", "Cluckmoo Idol", "Idol Heart", false);
    }
    Bot.Wait.ForPickup("Dwobo Coin");
    Core.CancelRegisteredQuests();
  }
  GemStonesOfnulgath(bloodStone = 100, quartz = 100, tanzanite = 100, uniGemStone = 1) {
    let gemstonesForNulgathQuest = 4918;
    let skeletalWarriorQuest1 = 374;
    let skeletalWarriorQuest2 = 375;
    let boneTerrorQuest = 376;
    if ((!Core.CheckInventory("Gemstone of Nulgath") && !Core.IsMember)) {
      Core.Logger("This quest requires you to have Gemstone of Nulgath and membership to be able to accept it.");
      return;
    }
    this.FarmUni13(1);
    this.GemStoneReceiptOfNulgath(1);
    this.Supplies("Unidentified 4");
    if (!Core.isCompletedBefore(boneTerrorQuest)) {
      Core.EquipClass(ClassType.Farm);
      if (!Core.isCompletedBefore(skeletalWarriorQuest1)) {
        Core.EnsureAccept(skeletalWarriorQuest1);
        Core.HuntMonster("battleundera", "Skeletal Warrior", "Yara\u0027s Ring");
        Core.EnsureComplete(skeletalWarriorQuest1);
      }
      if (!Core.isCompletedBefore(skeletalWarriorQuest2)) {
        Core.EnsureAccept(skeletalWarriorQuest2);
        Core.HuntMonster("battleundera", "Skeletal Warrior", "Skeletal Claymore", 6);
        Core.HuntMonster("battleundera", "Skeletal Warrior", "Bony Chestplate", 3);
        Core.EnsureComplete(skeletalWarriorQuest2);
      }
      if (!Core.isCompletedBefore(boneTerrorQuest)) {
        Core.EnsureAccept(boneTerrorQuest);
        Core.HuntMonster("battleundera", "Bone Terror", "Bone Terror\u0027s Head");
        Core.EnsureComplete(boneTerrorQuest);
      }
    }
    Core.AddDrop("Gem of Nulgath", "Bloodstone of Nulgath", "Quartz of Nulgath", "Tanzanite of Nulgath", "Unidentified Gemstone of Nulgath");
    while ((!Bot.ShouldStop() && ((((!Core.CheckInventory("Bloodstone of Nulgath", bloodStone) || !Core.CheckInventory("Quartz of Nulgath", quartz)) || !Core.CheckInventory("Tanzanite of Nulgath", tanzanite)) || !Core.CheckInventory("Unidentified Gemstone of Nulgath", uniGemStone))))) {
      Core.EnsureAccept(gemstonesForNulgathQuest);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("Twilight", "Abaddon", "Abbadon\u0027s Abide", false);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("ShadowfallWar", "Garden1", "Bottom", "*", "Ultimate Darkness Gem", false);
      Core.KillMonster("battleundera", "r3", "Left", "*", "Unidentified Weapon", false);
      Core.EnsureComplete(gemstonesForNulgathQuest);
    }
  }
  ForgeTaintedGems(quant = 1000) {
    let forgeTaintedGemsQuest = 4919;
    if ((!Core.CheckInventory("Gemstone of Nulgath") || !Core.IsMember)) {
      Core.Logger("This quest requires you to have Gemstone of Nulgath and membership to be able to accept it.");
      return;
    }
    this.GemStoneReceiptOfNulgath(1);
    this.Supplies("Unidentified 5");
    Core.AddDrop("Tainted Gem", "Unidentified Gemstone of Nulgath");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Tainted Gem", quant))) {
      Core.EnsureAccept(forgeTaintedGemsQuest);
      this.FarmGemofNulgath(1);
      this.GemStonesOfnulgath(0, 3, 1, 0);
      Core.EnsureComplete(forgeTaintedGemsQuest);
    }
  }
  ForgeDarkCrystalShards(quant = 1000) {
    if ((!Core.CheckInventory("Gemstone of Nulgath") && !Core.IsMember)) {
      Core.Logger("This quest requires you to have Gemstone of Nulgath and membership to be able to accept it");
      return;
    }
    this.GemStoneReceiptOfNulgath(1);
    this.Supplies("Unidentified 5");
    Core.AddDrop("Dark Crystal Shards", "Unidentified Gemstone of Nulgath");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Dark Crystal Shards", quant))) {
      Core.EnsureAccept(4920);
      this.FarmGemofNulgath(1);
      this.GemStonesOfnulgath(0, 5, 2, 0);
      Core.EnsureComplete(4920);
    }
  }
  ForgeDiamondsOfNulgath(quant = 1000) {
    if ((!Core.CheckInventory("Gemstone of Nulgath") && !Core.IsMember)) {
      Core.Logger("This quest requires you to have Gemstone of Nulgath and membership to be able to accept it.");
      return;
    }
    this.GemStoneReceiptOfNulgath(1);
    this.Supplies("Unidentified 5");
    Core.AddDrop("Diamonds for Nulgath", "Unidentified Gemstone of Nulgath");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Diamonds for Nulgath", quant))) {
      Core.EnsureAccept(4921);
      this.FarmGemofNulgath(1);
      this.GemStonesOfnulgath(0, 2, 0, 0);
      Core.EnsureComplete(4921);
    }
  }
  ForgeBloodGems(quant = 100) {
    if ((!Core.CheckInventory("Gemstone of Nulgath") && !Core.IsMember)) {
      Core.Logger("This quest requires you to have Gemstone of Nulgath and membership to be able to accept it");
      return;
    }
    this.GemStoneReceiptOfNulgath(1);
    this.Supplies("Unidentified 5");
    Core.AddDrop("Blood Gem of the Archfiend", "Unidentified Gemstone of Nulgath");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Blood Gem of the Archfiend", quant))) {
      Core.EnsureAccept(4922);
      this.FarmGemofNulgath(7);
      this.GemStonesOfnulgath(3, 5, 0, 0);
      Core.EnsureComplete(4922);
    }
  }
  CarveUniGemStone(item = null, quant = 1000) {
    const __self = this;
    let questDrops = ["Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Gem of Nulgath", "Blood Gem of the Archfiend"];
    if (!Core.IsMember) {
      Core.Logger("This quest requires you to have Gemstone of Nulgath and membership to be able to accept it");
      return;
    }
    if (((((item == null) && Core.CheckInventory(questDrops, quant))) || (((item != null) && Core.CheckInventory(item, quant))))) {
      return;
    }
    Core.KillMonster("tercessuinotlim", "m4", "Right", "Shadow of Nulgath", "Hadean Onyx of Nulgath", false);
    this.GemStoneReceiptOfNulgath(1);
    this.Supplies("Unidentified 5");
    if ((item != null)) {
      Core.AddDrop(item);
    } else {
      Core.AddDrop(questDrops);
    }
    while ((!Bot.ShouldStop() && (((item == null) || !Core.CheckInventory(item, quant))))) {
      Core.EnsureAccept(4923);
      Core.HuntMonster("WillowCreek", "Hidden Spy", "The Secret 1", false);
      this.FarmGemofNulgath(7);
      this.GemStonesOfnulgath(1, 3, 1, 1);
      function GetItemIdByName(itemName) {
        return ((itemName === "Dark Crystal Shard") ? 4770 : ((itemName === "Diamond of Nulgath") ? 4771 : ((itemName === "Gem of Nulgath") ? 6136 : ((itemName === "Blood Gem of the Archfiend") ? 22332 : ((itemName === "Tainted Gem") ? 4769 : -1)))));
      }
      let itemId = GetItemIdByName(item);
      if ((itemId !== -1)) {
        Core.EnsureComplete(4923, itemId);
      } else {
        Core.EnsureCompleteChoose(4923);
      }
      if ((item != null)) {
        Core.Logger((Bot.Inventory.IsMaxStack(item) ? "Max Stack Hit." : `${item}: ${Bot.Inventory.GetQuantity(item)}/${quant}`));
      }
    }
  }
  LeeryExchangeGold(quant = 100000000) {
    if ((!Core.IsMember || (Bot.Player.Gold() >= quant))) {
      return;
    }
    Core.AddDrop(this.Uni(13));
    this.Farm.ToggleBoost(BoostType.Gold);
    while ((!Bot.ShouldStop() && (Bot.Player.Gold() < quant))) {
      this.FarmUni13(13);
      while ((!Bot.ShouldStop() && Core.CheckInventory(this.Uni(13)))) {
        Core.EnsureAccept(554);
        Core.KillMonster("underworld", "r2", "up", "Undead Legend", "Undead Legend Rune", false);
        Core.EnsureComplete(554);
      }
    }
    Core.CancelRegisteredQuests();
    this.Farm.ToggleBoost(BoostType.Gold, false);
  }
  HireNulgathLarvae() {
    if ((Core.CheckInventory("Nulgath Larvae") || !Core.IsMember)) {
      return;
    }
    Core.AddDrop("Nulgath Larvae");
    Core.EnsureAccept(867);
    this.FarmVoucher(true, true);
    Core.HuntMonster("underworld", "Undead Legend", "Undead Legend Rune", false);
    Core.EnsureComplete(867);
    Bot.Wait.ForPickup("Nulgath Larvae");
  }
  SwindlesBilk(item) {
    if ((!(item) || String(item).trim().length === 0)) {
      throw __singleton("ArgumentException");
    }
    let rPDSuni = [this.Uni1(1), this.Uni1(6), this.Uni1(9), this.Uni1(16), this.Uni1(20)];
    Core.AddDrop(rPDSuni);
    Core.AddDrop("Blood Gem of the Archfiend");
  }
  Uni1(nr) {
    return `Unidentified ${nr}`;
  }
  FarmVoucher(member, KeepVoucher = false) {
    if ((((Core.CheckInventory("Voucher of Nulgath (non-mem)") && !member)) || ((Core.CheckInventory("Voucher of Nulgath") && member)))) {
      return;
    }
    Core.AddDrop((member ? "Voucher of Nulgath" : "Voucher of Nulgath (non-mem)"));
    Core.Logger(`KeepVoucher set to ${KeepVoucher}`);
    if ((this.hasOBoNPet || Core.CheckInventory(this.CragName))) {
      this.BambloozevsDrudgen((member ? "Voucher of Nulgath" : "Voucher of Nulgath (non-mem)"), KeepVoucher);
    }
    this.NewWorldsNewOpportunities((member ? "Voucher of Nulgath" : "Voucher of Nulgath (non-mem)"));
    this.VoidKnightSwordQuest((member ? "Voucher of Nulgath" : "Voucher of Nulgath (non-mem)"));
    this.Supplies((member ? "Voucher of Nulgath" : "Voucher of Nulgath (non-mem)"), KeepVoucher);
  }
  DreadrockGemExchange(quant = 1000) {
    if (Core.CheckInventory("Tainted Gem", quant)) {
      return;
    }
    this.FarmUni13(1);
    Core.AddDrop("Tainted Gem");
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Tainted Gem", quant);
    Core.RegisterQuests(4853);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Tainted Gem", quant))) {
      Core.KillMonster("dreadrock", "r3", "Bottom", "*", false);
    }
    Core.CancelRegisteredQuests();
  }
  BloodFromTheVoid(quant = 300) {
    if (Core.CheckInventory("Blood From the Void", quant, false)) {
      return;
    }
    if (!Core.isCompletedBefore(10581)) {
      Core.Logger("This farm requires the story in /tercesinvasion to be completed. if your geting this message please run the \u0060Story\\Nation\\TercesInvasion.cs\u0060 script for the story, the rerun w/e is farming this item.");
      return;
    }
    Core.AddDrop("Blood From the Void");
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests((Bot.Player.IsMember() ? 10583 : 10582));
    Core.FarmingLogger("Blood From the Void", quant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Blood From the Void", quant))) {
      Core.HuntMonster("tercesinvasion", "Archfiend Rodeleros", "Rodeleros\u0027 Blade Shard", false);
      Core.HuntMonster("tercesinvasion", "Archfiend Vigneron", "Vigneron\u0027s Chalice", false);
      Core.HuntMonster("tercesinvasion", "Archfiend Casimir", "Casimir\u0027s Pinky", false);
    }
    Core.CancelRegisteredQuests();
  }
};
CoreNation.LogMobItemQuant2 = (...__a) => __singleton("CoreNation").LogMobItemQuant2(...__a);
CoreNation.Uni1 = (...__a) => __singleton("CoreNation").Uni1(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreNation();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
