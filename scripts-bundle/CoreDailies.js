// Transpiled by AQMS Roslyn AST Transpiler from CoreDailies.cs

var frGift = globalThis.frGift = { Roses: 76272, Lilies: 76273, Tulips: 76274, Sunflowers: 76275, Chrysanthemums: 76276, Orchids: 76277, Apples: 76278, Oranges: 76279, Bananas: 76280, Strawberries: 76281, Grapes: 76282, Melons: 76283, Diamonds: 76284, Emeralds: 76285, Rubies: 76286, Sapphires: 76287, Opals: 76288, Turqoise: 76289, Chaos_Diemond: 76355, A_Fish: 76322, Cracked_Opal: 76657, Blood_Roseberry: 76658 };
var MineCraftingMetalsEnum = globalThis.MineCraftingMetalsEnum = { Aluminum: 11608, Barium: 11932, Gold: 12157, Iron: 12263, Copper: 12297, Silver: 12308, Platinum: 12315 };
var HardCoreMetalsEnum = globalThis.HardCoreMetalsEnum = { Arsenic: 11287, Beryllium: 11534, Chromium: 11591, Palladium: 11864, Rhodium: 12032, Thorium: 12075, Mercury: 12122 };
var DailyBoostRewards = globalThis.DailyBoostRewards = { EXP: 27552, Gold: 27553, Rep: 27554, Class: 27555, LowestQuantOwned: 0 };
var CoreDailies = globalThis.CoreDailies = class CoreDailies {
  constructor() {
    this.MineCraftingMetalsArray = ["Barium", "Copper", "Silver", "Platinum"];
    this.HardCoreMetalsMetalsArray = ["Arsenic", "Chromium", "Rhodium"];
    this.SkipOnMaxStack = true;
    this.frGiftIDs = [];
    this.frGiftNames = [];
    this.frRewards = ["Gold Voucher 25k", "Gold Voucher 100k", "Gold Voucher 500k", "Happy Penguin", "Combat Trophy", "Super-Fan Swag Token A", "Super-Fan Swag Token B", "Dragon Runestone", "Faded Pigment", "Daily Login Gold Boost! (20 Min)", "Daily Login XP Boost! (20 min)", "Daily Login Rep Boost! (20 Min)", "Arcane Quill", "Spirit Orb", "Legion Token", "Void Aura", "Unidentified 10"];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.RunCore();
  }
  DailyRoutine(quest, map, monster, item, quant = 1, isTemp = true, cell = null, pad = "Left", publicRoom = false) {
    if (Bot.Quests.IsDailyComplete(quest)) {
      return;
    }
    Core.AddDrop(item);
    Core.Join(map);
    Core.EnsureAccept(quest);
    if ((cell != null)) {
      Core.KillMonster(map, cell, pad, monster, item, quant, isTemp, true, publicRoom);
    } else {
      Core.HuntMonster(map, monster, item, quant, isTemp, true, publicRoom);
    }
    Core.EnsureComplete(quest);
    Bot.Wait.ForPickup("*");
  }
  CheckDailyv2(quest, any = true, shouldUnBank = true, items) {
    let Quest = Core.InitializeWithRetries((() => Core.EnsureLoad(quest)));
    if ((Quest == null)) {
      Core.Logger(`Failed to load quest ${quest}`);
      return false;
    }
    if (Bot.Quests.IsDailyComplete(quest)) {
      Core.Logger(`Daily/Weekly/Monthly "${Quest.Name} [${Quest.ID}]" is not available right now`);
      return false;
    }
    if (((items == null) || (items.length === 0))) {
      return true;
    }
    let invBank = Array.from((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).filter((x => (items || []).includes(x.Name))) || []);
    let maxCount = 0;
    for (const item of __iter(items)) {
      let _item = ((invBank || []).find((x => (x.Name === item))) ?? null);
      if (((_item != null) && (_item.Quantity === _item.MaxStack))) {
        if (any) {
          Core.Logger(`You already own the maximum amount of: ${item}`);
          return false;
        }
        maxCount++;
      }
      if ((shouldUnBank && (_item == null))) {
        Core.Unbank(item);
      }
    }
    if ((!any && (maxCount === items.length))) {
      Core.Logger(`You already own the maximum amount of: ${(items || []).join(",")}`);
      return false;
    }
    Bot.Drops.Add(items);
    if (((((quest >= 7156) && (quest < 7166)) && !Core.CheckInventory(50741, false)) && !Core.isCompletedBefore(quest))) {
      for (const questId of __iter(Enumerable.Range(7156, 10).Distinct())) {
        if ((!Core.isCompletedBefore(questId) && !Bot.Quests.IsDailyComplete(questId))) {
          Bot.Drops.Add(Core.QuestRewards(questId));
        }
      }
    }
    if (((quest >= 3075) && (quest < 3078))) {
      for (const questId of __iter(Enumerable.Range(3075, 3).Distinct())) {
        Bot.Drops.Add(Array.from(((Core.EnsureLoad(questId).Rewards || []).map((x => x.Name)) || []).filter((x => (!(Bot.Inventory.Items || []).some((i => (i.Name === x))) && !(Bot.Bank.Items || []).some((i => (i.Name === x)))))) || []));
      }
    }
    Core.AddDrop(Array.from((Core.EnsureLoad(quest).Requirements || []).map((x => x.Name)) || []));
    return true;
  }
  MineCrafting(metals = null, quant = 2, ToBank = false) {
    (metals = metals ?? this.MineCraftingMetalsArray);
    Core.Logger(`Daily: Mine Crafting (${(metals || []).join("/")})`);
    let allMetalsFound = (metals || []).every((metal => Core.CheckInventory(metal, quant, false)));
    if (allMetalsFound) {
      Core.Logger(`All metals were found with the needed quantity (${quant}).`);
      (metals = []);
      if (ToBank) {
        Core.ToBank(metals);
      }
      return;
    }
    if (!this.CheckDailyv2(2091, false, true, metals)) {
      return;
    }
    Core.EnsureAccept(2091);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("stalagbite", "Balboa", "Axe of the Prospector", false);
    Core.HuntMonster("stalagbite", "Balboa", "Raw Ore", 30);
    Core.Jump("r2");
    for (const metal of __iter(metals)) {
      if (!Core.CheckInventory(metal, quant, false)) {
        Core.AddDrop(metal);
        let metalID = Enum.Parse("MineCraftingMetalsEnum", metal);
        Core.EnsureComplete(2091, metalID);
        Bot.Wait.ForPickup(metal);
      }
      if ((ToBank && Core.CheckInventory(metal, false))) {
        Core.ToBank(metals);
      }
    }
    if (Bot.Quests.IsInProgress(2091)) {
      Core.Logger(`All desired metals were found with the needed quantity (${quant}), quest not completed`);
    }
    Core.Sleep();
  }
  HardCoreMetals(metals = null, quant = 1, ToBank = false) {
    if ((!Core.IsMember || !Core.isCompletedBefore(2090))) {
      return;
    }
    (metals = metals ?? this.HardCoreMetalsMetalsArray);
    Core.Logger(`Daily: Hard Core Metals (${(metals || []).join("/")})`);
    if (Core.CheckInventory(metals, quant, false)) {
      Core.Logger(`All "base" metals were found with the needed quantity (${quant}). Skipped`);
      if (ToBank) {
        Core.ToBank(metals);
      }
    }
    if (!this.CheckDailyv2(2098, false, true, metals)) {
      return;
    }
    Core.EnsureAccept(2098);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("stalagbite", "Balboa", "Axe of the Prospector", 1, false);
    Core.HuntMonster("stalagbite", "Balboa", "Raw Ore", 30);
    Core.Jump("r2");
    for (const metal of __iter(metals)) {
      if (!Core.CheckInventory(metal, quant, false)) {
        Core.AddDrop(metal);
        let metalID = Enum.Parse("HardCoreMetalsEnum", metal);
        Core.EnsureComplete(2098, metalID);
        Bot.Wait.ForPickup(metal);
      }
      if ((ToBank && Core.CheckInventory(metal, false))) {
        Core.ToBank(metals);
      }
    }
    if (Bot.Quests.IsInProgress(2098)) {
      Core.Logger(`All desired metals were found with the needed quantity (${quant}), quest not completed`);
    }
  }
  FungiforaFunGuy() {
    if (!Core.IsMember) {
      return;
    }
    Core.Logger("Daily: Fungi for a Fun Guy (BrightOak Reputation)");
    if ((Bot.Reputation.GetRank("Brightoak") === 10)) {
      Core.Logger("BrightOak is already rank 10. Skipped");
      return;
    }
    if (!this.CheckDailyv2(4465)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.EnsureAccept(4465);
    Core.HuntMonster("brightoak", "Grove Spore", "Colony Spore");
    Core.HuntMonster("brightoak", "Grove Spore", "Intact Spore");
    Core.EnsureComplete(4465);
  }
  BeastMasterChallenge() {
    if (!Core.IsMember) {
      return;
    }
    Core.Logger("Daily: Beast Master Class");
    if ((Bot.Reputation.GetRank("BeastMaster") === 10)) {
      Core.Logger("BeastMaster is already rank 10. Skipped");
      return;
    }
    if (!this.CheckDailyv2(3759)) {
      return;
    }
    this.DailyRoutine(3759, "swordhavenbridge", "Purple Slime", "Purple Slime", 10);
  }
  CyserosSuperHammer() {
    Core.Logger("Daily: Cysero\u0027s Super Hammer");
    if (Core.CheckInventory("Cysero\u0027s SUPER Hammer", false)) {
      Core.Logger("Skipped");
      return;
    }
    if ((!Core.CheckInventory("Cysero\u0027s SUPER Hammer", false) && Core.CheckInventory("C-Hammer Token", 90))) {
      Core.BuyItem("deadmoor", 500, "Cysero\u0027s SUPER Hammer");
      return;
    }
    if (!Core.CheckInventory("Mad Weaponsmith")) {
      Core.Logger("You don\u0027t own Mad Weaponsmith yet. Skipped");
      return;
    }
    if ((!this.CheckDailyv2(4310, true, true, "C-Hammer Token") && !Core.IsMember)) {
      return;
    }
    if ((!this.CheckDailyv2(4311, true, true, "C-Hammer Token") && Core.IsMember)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.DailyRoutine(4310, "deadmoor", "Geist", "Geist\u0027s Chain Link");
    if (Core.IsMember) {
      this.DailyRoutine(4311, "deadmoor", "Geist", "Geist\u0027s Pocket Lint");
    }
    Core.ToBank("C-Hammer Token", "Mad Weaponsmith", "Cysero\u0027s SUPER Hammer");
  }
  MadWeaponSmith() {
    Core.Logger("Daily: Mad Weaponsmith");
    if (Core.CheckInventory("Mad Weaponsmith", false)) {
      Core.Logger("Skipped");
      return;
    }
    if ((!Core.CheckInventory("Mad Weaponsmith", false) && Core.CheckInventory("C-Armor Token", 90, false))) {
      Core.Unbank("C-Armor Token");
      Core.BuyItem("deadmoor", 500, "Mad Weaponsmith");
      return;
    }
    if ((!this.CheckDailyv2(4308, true, true, "C-Armor Token") && !Core.IsMember)) {
      return;
    }
    if ((!this.CheckDailyv2(4309, true, true, "C-Armor Token") && Core.IsMember)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.DailyRoutine(4308, "deadmoor", "Nightmare", "Nightmare Fire");
    if (Core.IsMember) {
      this.DailyRoutine(4309, "deadmoor", "Nightmare", "Unlucky Horseshoe");
    }
    Core.ToBank("C-Armor Token", "Mad Weaponsmith");
  }
  BrightKnightArmor(checkArmor = true) {
    Core.Logger("Daily: Bright Knight Armor");
    if ((checkArmor && Core.CheckInventory("Bright Knight", false))) {
      Core.Logger("You already own the Bright Knight Armor, Skipped");
      return;
    }
    if (Core.CheckInventory(["Seal of Light", "Seal of Darkness"], 50)) {
      Core.BuyItem("alteonbattle", 574, "Bright Knight");
      return;
    }
    if (this.CheckDailyv2(3826, true, true, "Seal of Light")) {
      Core.EquipClass(ClassType.Solo);
      this.DailyRoutine(3826, "alteonbattle", "ULTRA Alteon", "Alteon Defeated");
    }
    if (this.CheckDailyv2(3825, true, true, "Seal of Darkness")) {
      Core.EquipClass(ClassType.Solo);
      this.DailyRoutine(3825, "sepulchurebattle", "ULTRA Sepulchure", "Sepulchure Defeated");
    }
    Core.JumpWait();
  }
  CollectorClass() {
    Core.Logger("Daily: The Collector Class");
    if (Core.CheckInventory([30229, 30250, 30253], true, false)) {
      Core.Logger("You already own The Collector. Skipped");
      return;
    }
    if (this.CheckDailyv2(1316, true, true, "Token of Collection")) {
      Core.EquipClass(ClassType.Farm);
      Core.FarmingLogger("Token of Collection", 90);
      this.DailyRoutine(1316, "terrarium", "Carnivorous Cricket", "This Might Be A Token", 2, false, "r2", "Right");
    }
    if (Core.IsMember) {
      Core.FarmingLogger("Token of Collection", 90);
      if (this.CheckDailyv2(1331, true, true, "Token of Collection")) {
        this.DailyRoutine(1331, "terrarium", "Killer Cricket", "This Is Definitely A Token", 2, false, "r2", "Right");
      }
      if (this.CheckDailyv2(1332, true, true, "Token of Collection")) {
        this.DailyRoutine(1332, "terrarium", "Killer Cricket", "This Could Be A Token", 2, false, "r2", "Right");
      }
    }
    if (Core.CheckInventory("Token of Collection", 90)) {
      Core.BuyItem("Collection", 324, 30250, 3015);
    }
  }
  Cryomancer() {
    Core.Logger("Daily: Cryomancer Class");
    if (Core.CheckInventory("Cryomancer", false)) {
      Core.Logger("You already own Cryomancer, Skipped");
      return;
    }
    if ((Core.IsMember && this.CheckDailyv2(3965, true, true, "Glacera Ice Token"))) {
      Core.EquipClass(ClassType.Farm);
      this.DailyRoutine(3965, "frozentower", "Frost Invader", "Dark Ice");
      Core.FarmingLogger("Glacera Ice Token", 84, "Glacera Ice Token");
      Core.ToBank("Glacera Ice Token");
    }
    if (this.CheckDailyv2(3966, true, true, "Glacera Ice Token")) {
      Core.EquipClass(ClassType.Farm);
      this.DailyRoutine(3966, "frozentower", "Frost Invader", "Dark Ice");
      Core.FarmingLogger("Glacera Ice Token", 84, "Glacera Ice Token");
      Core.ToBank("Glacera Ice Token");
    }
    if (Core.CheckInventory("Glacera Ice Token", 84)) {
      Core.BuyItem("frozenruins", 1056, 27525, 2603, 1);
    }
    Core.ToBank("Glacera Ice Token");
  }
  Pyromancer() {
    Core.Logger("Daily: Pyromancer Class");
    if ((Core.CheckInventory(12811) || Core.CheckInventory(12812))) {
      Core.Logger("You already own Pryomancer, Skipped");
      return;
    }
    Core.AddDrop("Shurpu Blaze Token");
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("xancave", "r9", "Down", "*", "Shurpu Blaze Token", 84, false);
    Core.BuyItem("xancave", 447, 12812, 1278);
    Core.SellItem("Shurpu Blaze Token", true);
  }
  ShadowScytheClass() {
    Core.Logger("Daily: ShadowScythe General Class");
    if (Core.CheckInventory("ShadowScythe General", false)) {
      Core.Logger("Skipped");
      return;
    }
    if ((!Core.CheckInventory("ShadowScythe General") && Core.CheckInventory("Shadow Shield", 100))) {
      Core.BuyItem("shadowfall", 1644, "ShadowScythe General");
      return;
    }
    if ((!this.CheckDailyv2(3828, true, true, "Shadow Shield") && ((Core.IsMember && !this.CheckDailyv2(3827, true, true, "Shadow Shield"))))) {
      return;
    }
    this.DailyRoutine(3828, "lightguardwar", "Citadel Crusader", "Broken Blade");
    if (Core.IsMember) {
      this.DailyRoutine(3827, "lightguardwar", "Citadel Crusader", "Broken Blade");
      if (Core.CheckInventory("Shadow Shield", 100)) {
        Core.BuyItem("shadowfall", 1644, "ShadowScythe General");
      }
    }
    Core.Jump("Cut1", "Left");
    Core.ToBank("Shadow Shield");
  }
  GrumbleGrumble() {
    if (!Core.CheckInventory(4845)) {
      return;
    }
    Core.Logger("Daily: Grumble Grumble (Blood Gem of the Archfiend)");
    if (!this.CheckDailyv2(592, false, false, ["Diamond of Nulgath", "Blood Gem of the Archfiend"])) {
      return;
    }
    Core.ChainComplete(592);
    Core.ToBank("Diamond of Nulgath", "Blood Gem of the Archfiend");
  }
  TenacityChallenge(item = null) {
    if ((!Core.CheckInventory("Nulgath Challenge Pet") || !this.CheckDailyv2(3319))) {
      Core.Logger((!this.CheckDailyv2(3319) ? "Daily Not Avaiable" : "You Don\u0027t Have \u0022Nulgath Challenge Pet\u0022. Pet is required for doing the quests."));
      return;
    }
    Core.Logger("Daily: Tenacity Challenge");
    Core.EquipClass(ClassType.Farm);
    Core.AddDrop(Core.QuestRewards(3319));
    Core.EnsureAccept(3319);
    Core.HuntMonster("deathpits", "Ghastly Darkblood", "Dark Runes", 6);
    Core.HuntMonster("evilwardage", "Bloodfiend", "Blood Runes", 7);
    if ((item != null)) {
      Core.EnsureCompleteChoose(3319, [item]);
    }
    if (!Core.CheckInventory("Blood Gem of the Archfiend", 100)) {
      Core.EnsureComplete(3319, 22332);
    } else {
      for (const Item of __iter(Core.EnsureLoad(3319).Rewards)) {
        if (Core.CheckInventory(Item.ID, Item.MaxStack)) {
          continue;
        } else {
          Core.EnsureComplete(3319, Item.ID);
          break;
        }
      }
    }
    Core.ToBank("Tained Gem", "Dark Crystal Shard", "Blood Gem of the Archfiend");
  }
  EldersBlood() {
    if (Core.CheckInventory("Elders\u0027 Blood", 20)) {
      return;
    }
    if (!this.CheckDailyv2(802, true, true, "Elders\u0027 Blood")) {
      return;
    }
    Core.AddDrop("Elders\u0027 Blood");
    Core.Logger("Daily: Elders\u0027 Blood");
    Core.EquipClass(ClassType.Farm);
    this.DailyRoutine(802, "arcangrove", "Gorillaphant", "Slain Gorillaphant", 50, "LeftBack", "Left");
    Bot.Wait.ForPickup("Elders\u0027 Blood");
  }
  SparrowsBlood(quant = 3) {
    if (!this.CheckDailyv2(803, false, true, "Sparrow\u0027s Blood")) {
      return;
    }
    if (Core.CheckInventory("Sparrow\u0027s Blood", 3)) {
      Core.Logger("You\u0027ve maxed out Sparrow\u0027s Blood [3]");
      return;
    }
    if (Core.CheckInventory("Sparrow\u0027s Blood", quant)) {
      Core.Logger(`You already have enough Sparrow's Blood (${Bot.Inventory.GetQuantity("Sparrow\u0027s Blood")}/${quant}). Skipped`);
      return;
    }
    Core.Logger("Daily: Sparrow\u0027s Blood");
    Core.AddDrop(5584);
    Core.AddDrop("Sparrow\u0027s Blood");
    Core.EquipClass(ClassType.Farm);
    Core.EnsureAccept(803);
    Core.KillMonster("arcangrove", "LeftBack", "Left", "*", "Blood Lily", 30);
    Core.KillMonster("arcangrove", "RightBack", "Left", "*", "Snapdrake", 17);
    Core.KillMonster("arcangrove", "Back", "Left", "*", "DOOM Dirt", 12);
    Core.EnsureComplete(803);
    Bot.Wait.ForDrop("Sparrow\u0027s Blood");
    Bot.Wait.ForPickup("Sparrow\u0027s Blood");
  }
  PearlOfNulgath() {
    Core.Logger("Daily: Pearl of Nulgath");
    if (((!this.CheckDailyv2(10047, true, true, "Pearl of Nulgath") || Core.CheckInventory("Pearl of Nulgath", 20)) || !Core.CheckInventory("Malakai\u0027s Katana Pet"))) {
      return;
    }
    Core.Unbank("Unidentified 10");
    if (!Core.CheckInventory("Unidentified 10", 25)) {
      Core.Logger(`You don't have enough Unidentified 10 (${Bot.Inventory.GetQuantity("Unidentified 10")}/25). Skipped`);
      return;
    }
    Core.ChainComplete(10047);
    Bot.Wait.ForPickup("Pearl of Nulgath");
    Core.ToBank("Unidentified 10");
  }
  ShadowShroud() {
    Core.Logger("Daily: Shadow Shroud");
    if ((!this.CheckDailyv2(486, true, true, "Shadow Shroud") || Core.CheckInventory("Shadow Shroud", 15, false))) {
      return;
    }
    this.DailyRoutine(486, "bludrut2", "Shadow Creeper", "Shadow Canvas", 5, "Enter", "Down");
    Core.ToBank("Shadow Shroud");
  }
  DagesScrollFragment(ToBank = false) {
    Core.Logger("Daily: Dage\u0027s Scroll Fragment");
    if ((!this.CheckDailyv2(3596, true, true, "Dage\u0027s Scroll Fragment") || Core.CheckInventory("Dage\u0027s Scroll Fragment", 13, false))) {
      return;
    }
    this.DailyRoutine(3596, "mountdoomskull", "*", "Chaos Power Increased", 6, "b1", "Left");
    Bot.Wait.ForPickup("Dage\u0027s Scroll Fragment");
    if (ToBank) {
      Core.ToBank("Dage\u0027s Scroll Fragment");
    }
  }
  CryptoToken() {
    Core.Logger("Daily: Crypto Token (/curio)");
    if ((!this.CheckDailyv2(6187, true, true, "Crypto Token") || Core.CheckInventory("Crypto Token", 300, false))) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.DailyRoutine(6187, "boxes", "Sneevil", "Metal Ore", "Closet", "Center");
    Core.ToBank("Crypto Token");
  }
  MonthlyTreasureChestKeys(log = true) {
    if ((!Core.IsMember || !Core.CheckInventory("Treasure Chest"))) {
      return;
    }
    Core.Logger("Montly: Treasure Chest Keys");
    if (!this.CheckDailyv2(1239)) {
      if (log) {
        Core.Logger(`Next keys are available on ${({}).AddMonths(1).ToLongDateString()}`);
      }
    } else {
      Core.AddDrop("Magic Treasure Chest Key");
      Core.ChainComplete(1239);
      Bot.Wait.ForPickup("Magic Treasure Chest Key");
    }
    let questData = Core.InitializeWithRetries((() => Core.EnsureLoad(1238)));
    if ((questData == null)) {
      Core.Logger(`Failed to load quest ${1238}`);
      return;
    }
    if (Core.CheckInventory(Array.from((questData.Rewards || []).map((x => x.Name)) || []), false)) {
      return;
    }
    let PreQuestInv = Array.from((Bot.Inventory.Items || []).map((x => x.Name)) || []);
    if ((Core.CheckInventory("Magic Treasure Chest Key") && Core.CheckInventory("Treasure Chest", 1))) {
      Bot.Drops.Add(Array.from((questData.Rewards || []).map((x => x.Name)) || []));
    }
    while (((!Bot.ShouldStop() && Core.CheckInventory("Magic Treasure Chest Key")) && Core.CheckInventory("Treasure Chest", 1))) {
      Core.ChainComplete(1238);
      Bot.Wait.ForPickup("*");
    }
    Core.ToBank(Array.from(Array.from((Bot.Inventory.Items || []).map((x => x.Name)) || []).Except(PreQuestInv) || []));
  }
  WheelofDoom(log = true) {
    let GoD = ((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).find((x => ((x?.Name) === "Gear of Doom"))) ?? null);
    let TP = ((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).find((x => ((x?.Name) === "Treasure Potion"))) ?? null);
    if (log) {
      Core.Logger(((`Wheel of Doom\n` + `Gear of Doom: ${((GoD?.Quantity) ?? 0)}/3 | Treasure Potion: ${((TP?.Quantity) ?? 0)}\n`) + `${((Core.IsMember ? `Daily: ${((this.CheckDailyv2(3075) ? "\u2705" : "\u274C"))} | Weekly: ${((this.CheckDailyv2(3076) ? "\u2705" : "\u274C"))}` : `Weekly: ${((this.CheckDailyv2(3076) ? "\u2705" : "\u274C"))}`))}`));
    }
    let PreQuestInv = Array.from(((Bot.Inventory.Items || []).filter((x => ((x != null) && (x.ID > 0)))) || []).map((x => x.ID)) || []);
    if ((Bot.Player.IsMember() && this.CheckDailyv2(3075))) {
      Core.ChainComplete(3075);
    }
    if ((Core.CheckInventory("Gear of Doom", 3) && this.CheckDailyv2(3076))) {
      Core.ChainComplete(3076);
    }
    Bot.Wait.ForPickup("*");
    let NewItems = Array.from((Bot.Inventory.Items || []).filter((x => (((x != null) && (x.ID > 0)) && !(PreQuestInv || []).includes(x.ID)))) || []);
    if ((NewItems.length <= 0)) {
      return;
    }
    Core.Logger(("New items: " + ((NewItems || []).map((x => x.Name)) || []).join(" | ")));
    Core.ToBank(Array.from((NewItems || []).map((x => x.ID)) || []));
  }
  NSoDDaily(IgnoreSwords = true) {
    if (((!IgnoreSwords && Core.CheckInventory(["Necrotic Sword of Doom", "Dual Necrotic Swords of Doom"], true)) && Core.CheckInventory("Void Aura", 7500))) {
      return;
    }
    Core.Logger("Daily: Void Auras");
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Void Aura", "(Necro) Scroll of Dark Arts");
    if (Core.IsMember) {
      if (this.CheckDailyv2(8652)) {
        Core.EnsureAccept(8652);
        if (Core.isCompletedBefore(3119)) {
          Core.AddDrop("Kraken Doubloon");
          Core.RegisterQuests(3119);
          while ((!Bot.ShouldStop() && !Core.CheckInventory("Kraken Doubloon", 13))) {
            Core.HuntMonster("chaoskraken", "Chaos Kraken", "Kraken Keelhauled");
          }
          Core.CancelRegisteredQuests();
        } else {
          Core.HuntMonster("chaoskraken", "Chaos Kraken", "Kraken Doubloon", 13, false, true);
        }
        Core.KillMonster("ancienttrigoras", "r2a", "Left", "Ancient Trigoras", "Ancient Trigora\u0027s Horns", 3, false);
        Core.Equip("Yami no Ronin");
        Core.KillMonster("gravechallenge", "r19", "Left", "Graveclaw the Destroyer", "Graveclaw\u0027s Broken Axe", false);
        Core.EnsureComplete(8652);
        Bot.Wait.ForPickup("Void Aura");
      }
    }
    if (this.CheckDailyv2(8653)) {
      Core.EnsureAccept(8653);
      Core.EquipClass(ClassType.Dodge);
      Core.HuntMonster("icewing", "Warlord Icewing", "Glacial Pinion", false, true);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("hydrachallenge", "Hydra Head 90", "Hydra Eyeball", 3, false);
      Core.EquipClass(ClassType.Dodge);
      Core.HuntMonster("voidflibbi", "Flibbitiestgibbet", "Flibbitigiblets", false, true);
      Core.EnsureComplete(8653);
      Bot.Wait.ForPickup("Void Aura");
    }
  }
  FreeDailyBoost(reward = DailyBoostRewards.LowestQuantOwned) {
    if ((!Core.IsMember || !this.CheckDailyv2(4069))) {
      return;
    }
    Core.Logger("Daily: Free Boost");
    let boostQuest = Core.EnsureLoad(4069);
    let allItems = [];
    let rewardQuantities = (boostQuest.Rewards || []).filter((r => ((r.ID !== 27552) || (Bot.Player.Level() < 100)))).ToDictionary((r => r), (r => ((((allItems || []).find((item => (item.ID === r.ID))) ?? null)?.Quantity) ?? 0)));
    if ((reward !== DailyBoostRewards.LowestQuantOwned)) {
      let selectedItem = ((rewardQuantities.Keys || []).find((r => (r.ID === reward))) ?? null);
      if (((selectedItem != null) && (rewardQuantities[selectedItem] === rewardQuantities.Values.Max()))) {
        Core.Logger(`Selected reward ${reward} (ID: ${selectedItem.ID}) is max stacked with quantity ${rewardQuantities[selectedItem]}. Switching to the lowest quantity reward.`);
        (reward = DailyBoostRewards.LowestQuantOwned);
      }
    }
    let selectedReward = ((reward === DailyBoostRewards.LowestQuantOwned) ? ((rewardQuantities.OrderBy((p => p.Value)) || [])[0] ?? null).Key : (((rewardQuantities.Keys || []).find((r => (r.ID === reward))) ?? null) ?? ((rewardQuantities.OrderBy((p => p.Value)) || [])[0] ?? null).Key));
    if ((selectedReward == null)) {
      return;
    }
    Core.Logger(`Selected reward: ${selectedReward.Name} (ID: ${selectedReward.ID}) with quantity ${rewardQuantities[selectedReward]}`);
    Core.AddDrop(selectedReward.ID);
    Core.ChainComplete(4069, selectedReward.ID);
    Bot.Wait.ForDrop(selectedReward.ID);
    Bot.Wait.ForPickup(selectedReward.ID);
    Core.ToBank(selectedReward.ID);
  }
  PowerGem() {
    if (!Bot.Flash.CallGameFunction("world.myAvatar.isEmailVerified")) {
      Core.Logger("Account doesn\u0027t have a verified email.");
      return;
    }
    Core.Logger("Weekly: Power Gems");
    if ((Core.CheckInventory("Power Gem", 1000, false) || !this.CheckDailyv2(9109))) {
      Core.Logger("You have the maximum amount of Power Gems");
      return;
    }
    Core.EnsureAccept(9109);
    Core.HuntMonster("boxes", "Sneevil", "News Scroll", false);
    Core.EnsureComplete(9109);
    Bot.Wait.ForPickup("Power Gem");
    Core.ToBank("Power Gem");
  }
  GoldenInquisitor() {
    Core.Logger("Daily: Golden Inquisitor of Shadowfall");
    let rewards = Core.QuestRewards(491);
    if ((Core.CheckInventory(rewards, false) || !this.CheckDailyv2(491))) {
      return;
    }
    Core.EnsureAccept(491);
    Bot.Drops.Add(Array.from((Core.EnsureLoad(491).Rewards || []).map((x => x.Name)) || []));
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("citadel", "Inquisitor Guard", "Inquisitor Contract", 7);
    Core.EnsureComplete(491);
    Bot.Wait.ForPickup("*");
    Core.ToBank(rewards);
  }
  DesignNotes() {
    Core.Logger("Daily: Read the Design Notes!");
    if (((Bot.Reputation.GetRank("Loremaster") !== 10) && this.CheckDailyv2(1213))) {
      Core.ChainComplete(1213);
    }
  }
  MoglinPets() {
    Core.Logger("Daily: Moglin Pets");
    let pets = ["Twig Pet", "Twilly Pet", "Zorbak Pet"];
    if (Core.CheckInventory(pets, false)) {
      return;
    }
    for (const pet of __iter(pets)) {
      if (Core.CheckInventory(pet, false)) {
        continue;
      }
      let dailyDone = !this.CheckDailyv2(4159);
      if ((!Core.CheckInventory("Moglin MEAL", 30) && !dailyDone)) {
        Core.Logger(("Dedicating daily to " + pet));
        Core.AddDrop("Moglin MEAL");
        Core.EnsureAccept(4159);
        Core.HuntMonster("nexus", "Frogzard", "Frogzard Meat", 3);
        Core.EnsureComplete(4159);
        Bot.Wait.ForPickup("Moglin MEAL");
        (dailyDone = true);
      }
      if (Core.CheckInventory("Moglin MEAL", 30)) {
        Core.BuyItem("ariapet", 1081, pet);
      }
      Core.ToBank("Moglin MEAL");
      if (dailyDone) {
        break;
      }
    }
  }
  BreakIntotheHoard(KeepReward = false, bank = false) {
    if (!this.CheckDailyv2(3898)) {
      return;
    }
    if (!Core.HasAchievement(30, "ip6")) {
      Core.Logger("\u0022Break Into the Hoard\u0022 daily quest requires you to purchase BoneBreaker Adventure Pack to be able to complete it.");
      return;
    }
    if (!Core.isCompletedBefore(5981)) {
      Core.Logger("Requires storyline completetion, run the standalone daily (if you have the required items.)...)");
      return;
    }
    Core.BuyItem("battleon", 1046, 27222);
    let QuestReward = [];
    if (KeepReward) {
      Core.AddDrop("BoneBreaker Medallion");
    }
    Core.EnsureAccept(3898);
    Core.HuntMonster("bonebreak", "Undead Berserker", "Warrior Defeated", 5, false);
    Core.EnsureComplete(3898);
    Bot.Wait.ForPickup("BoneBreaker Medallion");
    if (bank) {
      for (const item of __iter(QuestReward)) {
        if (Core.CheckInventory(item.ID, false)) {
          Core.ToBank(item.ID);
        }
      }
    }
  }
  NCSGem(quant = 15) {
    Core.Logger("Daily: NCS Gem");
    if (Core.CheckInventory("NCS Gem", quant)) {
      return;
    }
    if (!this.CheckDailyv2(9642, true, true, "NCS Gem")) {
      return;
    }
    Core.AddDrop("NCS Gem");
    Core.EnsureAccept(9642);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("shadowrealm", "Shadow Lord", "Lovely Favor", false);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("shadowrealm", "Shadow Makai", "Lovely Request", 100, false);
    Core.EnsureComplete(9642);
  }
  EldenRuby(quant = 25) {
    Core.Logger("Daily: Elden Ruby");
    if (Core.CheckInventory("Elden Ruby", quant)) {
      return;
    }
    if (!this.CheckDailyv2(9896, true, true, "Elden Ruby")) {
      return;
    }
    if (!Core.CheckInventory("Compass Rose Skull")) {
      Core.Logger("Getting the Compass Rose Skull.");
      Core.EnsureAccept(9894);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("shadowfall", "Cursed Treasure", "Suspicious Ruby", 1);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("shadowfall", "Vindicator Recruit", "Soul\u0027s Deepest Darkness", 5);
      Core.HuntMonster("shadowfall", "Vindicator Soldier", "Soul\u0027s Deepest Darkness", 5);
      Core.EnsureComplete(9894);
    }
    if (!Core.CheckInventory("Obsessor Captain")) {
      Core.Logger("Getting the Obsessor Captain.");
      Core.HuntMonsterQuest(9895, ["shadowrealm", "Shadow Lord", ClassType.Solo]);
    }
    Core.Unbank("Compass Rose Skull", "Obsessor Captain");
    Core.AddDrop("Elden Ruby");
    Core.EnsureAccept(9896);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("trygve", "Vindicator Recruit", "Soul\u0027s Deepest Darkness", 5);
    Core.HuntMonster("greed", "Cursed Treasure", "Suspicious Ruby");
    Core.EnsureComplete(9896);
    Core.ToBank("Compass Rose Skull", "Obsessor Captain");
  }
  EnchantedDarkBlood(quant = 10) {
    Core.Logger("Daily: Enchanted Dark Blood");
    if (Core.CheckInventory("Enchanted Dark Blood", quant)) {
      return;
    }
    if (!this.CheckDailyv2(2677, true, true, "Enchanted Dark Blood")) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonsterQuest(2677, "falguard", "Chaonslaught Caster");
  }
  Friendships() {
    const __self = this;
    let waitForPacket = false;
    let friends = [];
    let _friendshipInfo = null;
    (Bot.Events.ExtensionPacketReceived += friendshipPacketReader);
    try {
      if (!RefreshFriendshipData(friends)) {
        return;
      }
      if ((friends || []).every((f => (!f.CanGift && ((!f.CanTalk || (f.NPC === "Linus"))))))) {
        Core.Logger(`All the friendship dailies have already been completed today.`);
        return;
      }
      Bot.Drops.Add(this.frGiftIDs);
      Core.AddDrop(this.frRewards);
      if (Core.isCompletedBefore(793)) {
        handleFriendship("Dage the Evil", frGift.Cracked_Opal);
      }
      if ((Bot.Player.Level() >= 80)) {
        handleFriendship("Gravelyn", frGift.Blood_Roseberry);
      }
      handleFriendship("Nulgath", frGift.Apples);
      handleFriendship("Twig", frGift.Melons);
      handleFriendship("Twilly", frGift.Apples, frGift.Orchids);
      handleFriendship("Maya", frGift.Chrysanthemums, frGift.Apples);
      handleFriendship("Yulgar", frGift.Turqoise, frGift.Orchids, frGift.Melons);
      handleFriendship("Mi", frGift.Sapphires, frGift.Lilies);
      handleFriendship("Lord Brentan", frGift.Oranges, frGift.Rubies);
      handleFriendship("Warlic", frGift.Sapphires, frGift.Sunflowers);
      handleFriendship("Zorbak", frGift.Apples);
      handleFriendship("Smoglin", frGift.Turqoise, frGift.Apples);
      if ((Bot.Player.Level() >= 80)) {
        handleFriendship("Drakath", frGift.Chaos_Diemond);
      }
      handleFriendship("Xang", frGift.Emeralds, frGift.Grapes);
      handleFriendship("Linus", frGift.A_Fish);
      handleFriendship("Sally", frGift.Rubies, frGift.Tulips);
      handleFriendship("Xing", frGift.Opals, frGift.Bananas);
      if (!Core.HasWebBadge("Penguin BFF")) {
        if (Core.CheckInventory("Happy Penguin")) {
          Core.ChainComplete(9108);
          Core.ToBank("Happy Penguin");
        } else {
          Core.Logger(`🥺 we don't have the cute little penguin so no badge for you...`);
        }
      }
    } finally {
      (Bot.Events.ExtensionPacketReceived -= friendshipPacketReader);
      Core.ToBank(this.frGiftIDs);
      Core.ToBank((this.frRewards || []).slice(3));
    }
    function handleFriendship(npc, gifts) {
      let friend = ((friends || []).find((f => (String(f.NPC || "").toLowerCase() === String(npc || "").toLowerCase()))) ?? null);
      if ((friend == null)) {
        Core.Logger(`NPC "${npc}" not found. Check for typos`);
        return;
      }
      let canDoDaily = (friend.CanGift || ((friend.CanTalk && (friend.NPC !== "Linus"))));
      if (!canDoDaily) {
        Core.Logger(`Friendship dailies unavailable: ${friend.NPC}`);
        return;
      } else {
        Core.Logger(`Daily: Friendship (${friend.NPC})`);
      }
      Core.Join(friend.Map);
      SendWaitedPacket(`%xt%zm%friendshipInfo%${Bot.Map.RoomID}%${friend.NPC}%`);
      if ((friend.CanTalk && (friend.NPC !== "Linus"))) {
        SendWaitedPacket(`%xt%zm%friendshipTalk%${Bot.Map.RoomID}%`);
        SendWaitedPacket(`%xt%zm%friendshipChoice%${Bot.Map.RoomID}%1%`);
        InformLogger(`Talked to ${friend.NPC}. Through the bot this has a 50% chance of giving hearts.`, friend);
      }
      if (friend.CanGift) {
        let _gifts = [];
        if (!Core.CheckInventory(_gifts, true)) {
          if ((gifts.length === 1)) {
            Core.FarmingLogger(String(String(gifts[0]) || "").replaceAll("_", " "), 1);
          } else {
            Core.Logger(("Farming for one of the following items: " + ([] || []).join(" | ")));
          }
          switch (gifts[0]) {
            case frGift.Chrysanthemums:
            case frGift.Orchids:
            case frGift.Roses:
            case frGift.Sunflowers:
            case frGift.Tulips:
              Core.EquipClass(ClassType.Farm);
              while ((!Bot.ShouldStop() && !Core.CheckInventory(_gifts, true))) {
                Core.HuntMonster("battleodium", "Widowing", false);
              }
              break;
            case frGift.Lilies:
              Core.EquipClass(ClassType.Farm);
              while ((!Bot.ShouldStop() && !Core.CheckInventory(_gifts, true))) {
                Core.HuntMonster("greyguard", "Gloombloom", false);
              }
              break;
            case frGift.Chaos_Diemond:
              Core.EquipClass(ClassType.Farm);
              Core.KillMonster("battleodium", "r6", "Left", "Vileture", "Grapes", false);
              Core.KillMonster("battleodium", "r6", "Left", "Diemond", "Diamonds", false);
              Core.BuyItem("battleodium", 2236, "Chaos Diemond");
              break;
            case frGift.Cracked_Opal:
              Core.EquipClass(ClassType.Farm);
              Core.KillMonster("battleodium", "r6", "Left", "Vileture", "Melons", false);
              while ((!Bot.ShouldStop() && !Core.CheckInventory(76288))) {
                Core.KillMonster("battleodium", "r6", "Left", "Diemond", false);
                Bot.Drops.Pickup(76288);
                Bot.Wait.ForPickup(76288);
              }
              Core.BuyItem("battleodium", 2236, "Cracked Opal");
              break;
            case frGift.Blood_Roseberry:
              Core.EquipClass(ClassType.Farm);
              Core.HuntMonster("battleodium", "Widowing", "Roses", false);
              Core.KillMonster("battleodium", "r6", "Left", "Vileture", "Strawberries", false);
              Core.BuyItem("battleodium", 2236, "Blood Roseberry");
              break;
            case frGift.A_Fish:
              if (!Bot.Quests.IsUnlocked(9107)) {
                Core.EquipClass(ClassType.Solo);
                Core.HuntMonster("greyguard", "Odium", "A Fish", false);
              } else {
                Core.EquipClass(ClassType.Farm);
                Core.HuntMonster("battleodium", "Widowing", "Roses", false);
                Core.KillMonster("battleodium", "r6", "Left", "Vileture", "Strawberries", false);
                while ((!Bot.ShouldStop() && !Core.CheckInventory(76286))) {
                  Core.KillMonster("battleodium", "r6", "Left", "Diemond", false);
                }
                Core.ChainComplete(9107);
                Bot.Wait.ForPickup(gifts[0]);
              }
              break;
            case frGift.Apples:
            case frGift.Bananas:
            case frGift.Grapes:
            case frGift.Melons:
            case frGift.Oranges:
            case frGift.Strawberries:
              Core.EquipClass(ClassType.Farm);
              while ((!Bot.ShouldStop() && !Core.CheckInventory(_gifts, true))) {
                Core.KillMonster("battleodium", "r6", "Left", "Vileture", false);
              }
              break;
            default:
              Core.EquipClass(ClassType.Farm);
              while ((!Bot.ShouldStop() && !Core.CheckInventory(_gifts, true))) {
                Core.KillMonster("battleodium", "r6", "Left", "Diemond", false);
              }
              break;
          }
        }
        Core.JumpWait();
        let selectedGift = Bot.Inventory.Items.Find((x => (_gifts || []).includes(x.ID)));
        if ((selectedGift == null)) {
          if ((gifts.length > 1)) {
            Core.Logger(("Failed to parse any of the following items from your inventory: " + String(((gifts || []).map((x => String(x))) || []).join(" | ") || "").replaceAll("_", " ")));
          } else {
            Core.Logger(`Failed to find "${String(String(gifts[0]) || "").replaceAll("_", " ")}" in your inventory.`);
          }
          return;
        }
        SendWaitedPacket(`%xt%zm%friendshipGift%${Bot.Map.RoomID}%${selectedGift.ID}%${selectedGift.CharItemID}%`);
        InformLogger(`Gifted ${selectedGift.Name} to ${friend.NPC}.`, friend);
        if (Bot.Inventory.Contains(selectedGift.ID)) {
          Core.ToBank(selectedGift.ID);
        }
      }
    }
    function friendshipPacketReader(packet) {
      let type = packet["params"].type;
      let data = packet["params"].dataObj;
      if (((!(type == null)) && (type === "json"))) {
        let cmd = String(data.cmd);
        switch (cmd) {
          case "friendshipInfo":
          case "friendshipTalk":
          case "friendshipChoice":
            (waitForPacket = true);
            break;
          case "friendshipStats":
            (_friendshipInfo = String(data.friendships));
            break;
        }
      }
    }
    function RefreshFriendshipData(friends, retries = 2) {
      for (let i = 0; (i <= retries); i++) {
        (_friendshipInfo = null);
        Bot.Send.Packet(`%xt%zm%friendshipStats%${Bot.Map.RoomID}%`);
        Bot.Wait.ForTrue((() => (_friendshipInfo != null)), 30);
        if ((_friendshipInfo != null)) {
          try {
            (friends = JsonConvert.DeserializeObject(_friendshipInfo));
            if (((friends != null) && (friends.length > 0))) {
              return true;
            }
          } catch (ex) {
            Core.Logger(`Failed to parse friendship data: ${ex.Message}`);
          }
        }
        if ((i < retries)) {
          Core.Logger(`Retrying friendship data refresh... (${(i + 1)}/${retries})`);
        }
      }
      Core.Logger("Something went wrong, friendshipInfo is null");
      (friends = []);
      return false;
    }
    function InformLogger(text, info) {
      let oldNum = info.DisplayHearts;
      let refreshed = RefreshFriendshipData(friends);
      if ((!refreshed || (friends.length === 0))) {
        Core.Logger((text + " (Unable to verify hearts gained)"));
        return;
      }
      let npc = info.NPC;
      let updatedInfo = ((friends || []).find((f => (f.NPC === npc))) ?? null);
      if ((updatedInfo == null)) {
        Core.Logger((text + " (NPC not found in refresh)"));
        return;
      }
      (info = updatedInfo);
      let addNum = (info.DisplayHearts - oldNum);
      Core.Logger((text + ` You gained ${addNum} heart${(((addNum > 1) ? "s" : ""))}`));
    }
    function SendWaitedPacket(packet) {
      (waitForPacket = false);
      Bot.Send.Packet(packet);
      if (!Bot.Wait.ForTrue((() => waitForPacket), 30)) {
        let packetType = ((String(packet || "").split("%").length > 3) ? String(packet || "").split("%")[3] : "unknown");
        Core.Logger(`Warning: Packet timeout - ${packetType}`);
      }
    }
  }
};
CoreDailies.frGift = frGift;
CoreDailies.prototype.frGift = frGift;

var FriendshipInfo = globalThis.FriendshipInfo = class FriendshipInfo {
  constructor() {
    this.NPC = "";
    this.Map = "";
  }
  get Hearts() { return this.__p_Hearts ?? 0; }
  set Hearts(v) { this.__p_Hearts = v; }
  get DisplayHearts() { return this.__p_DisplayHearts ?? 0; }
  set DisplayHearts(v) { this.__p_DisplayHearts = v; }
  get CanTalk() { return this.__p_CanTalk ?? false; }
  set CanTalk(v) { this.__p_CanTalk = v; }
  get GiftCount() { return this.__p_GiftCount ?? 0; }
  set GiftCount(v) { this.__p_GiftCount = v; }
  get CanGift() { return this.__p_CanGift ?? false; }
  set CanGift(v) { this.__p_CanGift = v; }
  ToString() {
    return `${this.NPC}: ${this.DisplayHearts} Hearts | Talked = ${!this.CanTalk} | Gifted = ${!this.CanGift}`;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreDailies();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
