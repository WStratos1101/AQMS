// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/FourHarbingers/CoreFourHarbingers.cs

var FarmMode = globalThis.FarmMode = { Once: 0, Until_Stopped: 1, Quest_Completions: 2, Item_Quantity: 3 };
var CoreFourHarbingers = globalThis.CoreFourHarbingers = class CoreFourHarbingers {
  constructor() {
    this.AllMergeItems = ["Celestial Dragon of Time", "Infernal Dragon of Time", "Harbinger of War", "Harbinger of Famine", "Harbinger of Death", "Harbinger of Conquest", "Bow of Halosis", "Halosis\u0027 Divine Wheel", "Wings of Mors", "Bello\u0027s Armaments", "Bello\u0027s Braziers", "Bello\u0027s Sanctified Braziers", "Hunting Bow of Halosis", "Poise of Halosis", "Poise of Fames", "Poise of Mors", "Poise of Bello", "Infernal Dragon of Time Hood", "Celestial Dragon of Time Hood", "Bello\u0027s Brazier", "Fames\u0027 Barren Scale", "Bello\u0027s Sanctified Brazier", "Nightstar Companion", "Scythe of Mors"];
    this.Bot = Bot;
    this.Core = Core;
    this.GoldVoucher100k = "Gold Voucher 100k";
    this.GoldVoucher500k = "Gold Voucher 500k";
    this.MergeRecipes = this.CreateMergeRecipes();
  }
  UsePotionsEnabled() {
    return Bot.Config.Get("UsePotions");
  }
  DoEnhancementsEnabled() {
    return Bot.Config.Get("DoEnhancements");
  }
  GetFarmMode(doAllMode, farmModeOverride) {
    if (doAllMode) {
      return farmModeOverride;
    }
    if ((Bot.Config.Get("FarmQuantity") === 0)) {
      return FarmMode.Until_Stopped;
    }
    return FarmMode.Quest_Completions;
  }
  GetFarmQuantity(doAllMode, farmQuantityOverride) {
    if (doAllMode) {
      return farmQuantityOverride;
    }
    return Bot.Config.Get("FarmQuantity");
  }
  GetFarmItem(doAllMode, farmItemOverride) {
    if (doAllMode) {
      return farmItemOverride;
    }
    return "";
  }
  AddDrops(drops) {
    Bot.Drops.Add(drops);
  }
  __ov_EquipClass_0(className) {
    if (!Core.CheckInventory(className, false)) {
      Core.Logger(`WARNING: ${className} is required for this setup.`, true);
      return false;
    }
    if (!Bot.Inventory.Contains(className)) {
      if ((Core.InventoryBagFreeSlots <= 0)) {
        Core.Logger(`WARNING: ${className} is in the bank, but no free inventory slot is available.`, true);
        return false;
      }
      Bot.Bank.EnsureToInventory(className);
      Bot.Wait.ForTrue((() => Bot.Inventory.Contains(className)), 20);
      if (!Bot.Inventory.Contains(className)) {
        Core.Logger(`WARNING: ${className} could not be moved from the bank.`, true);
        return false;
      }
    }
    Core.Equip(className);
    Bot.Wait.ForItemEquip(className);
    if (!Bot.Inventory.IsEquipped(className)) {
      Core.Logger(`WARNING: ${className} could not be equipped.`, true);
      return false;
    }
    return true;
  }
  __ov_EquipClass_1(className, fallbackClass, allowFallback, resolvedClass) {
    (resolvedClass = className);
    if (!Core.CheckInventory(className, false)) {
      if ((!allowFallback || !Core.CheckInventory(fallbackClass, false))) {
        Core.Logger(`WARNING: ${className} is required for this setup.`, true);
        return false;
      }
      Core.Logger(`WARNING: ${className} was selected, but you do not own it. Falling back to ${fallbackClass}.`, true);
      (resolvedClass = fallbackClass);
    }
    return this.EquipClass(resolvedClass);
  }
  EquipClass(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 1 && typeof __a[0] === "string") return this.__ov_EquipClass_0(...__a);
    if (__n >= 4 && __n <= 4 && typeof __a[0] === "string") return this.__ov_EquipClass_1(...__a);
    if (__n >= 1 && __n <= 1) return this.__ov_EquipClass_0(...__a);
    if (__n >= 4 && __n <= 4) return this.__ov_EquipClass_1(...__a);
    return this.__ov_EquipClass_1(...__a);
  }
  EnsureBossRoom(cell, pad) {
    if (!Bot.Map.Name().Equals("fourharbingers", StringComparison.OrdinalIgnoreCase)) {
      Core.Join("fourharbingers-100000", cell, pad);
      return false;
    }
    if (!Bot.Player.Cell().Equals(cell, StringComparison.OrdinalIgnoreCase)) {
      Core.Jump(cell, pad);
      return false;
    }
    return true;
  }
  ReturnToSafeRoom() {
    if (!Bot.Map.Name().Equals("fourharbingers", StringComparison.OrdinalIgnoreCase)) {
      Core.Join("fourharbingers-100000", "Enter", "Spawn");
    } else {
      if (!Bot.Player.Cell().Equals("Enter", StringComparison.OrdinalIgnoreCase)) {
        Core.Jump("Enter", "Spawn");
      }
    }
    Bot.Wait.ForCombatExit();
  }
  StopSkills() {
    Bot.Skills.Resume();
    Bot.Skills.Stop();
    Bot.Wait.ForTrue((() => !Bot.Skills.TimerRunning), 20);
  }
  RunQuests(questID, fightBoss, restockPotions, farmMode, farmQuantity, farmItem) {
    if ((farmQuantity < 1)) {
      (farmQuantity = 1);
    }
    if (((farmMode === FarmMode.Item_Quantity) && (!(farmItem) || String(farmItem).trim().length === 0))) {
      Core.Logger("WARNING: Farm Mode is Item Quantity, but Farm Item is empty.", true);
      return false;
    }
    let completions = 0;
    while ((!Bot.ShouldStop() && !this.FarmTargetReached(farmMode, farmQuantity, farmItem, completions))) {
      if (!fightBoss()) {
        return false;
      }
      Bot.Wait.ForQuestComplete(questID);
      completions++;
      if (!this.FarmTargetReached(farmMode, farmQuantity, farmItem, completions)) {
        restockPotions();
      }
    }
    return this.FarmTargetReached(farmMode, farmQuantity, farmItem, completions);
  }
  FarmTargetReached(farmMode, farmQuantity, farmItem, completions) {
    if ((farmMode === FarmMode.Once)) {
      return (completions >= 1);
    }
    if ((farmMode === FarmMode.Quest_Completions)) {
      return (completions >= farmQuantity);
    }
    if ((farmMode === FarmMode.Until_Stopped)) {
      return false;
    }
    return Core.CheckInventory(farmItem, farmQuantity, false);
  }
  GetPotion(itemName, voucherName, voucherQuantity, voucherCost, targetQuantity, requiredAlchemyRank = 0, requiredFaction = "", requiredFactionRank = 0) {
    try {
      if ((Bot.Inventory.GetQuantity(itemName) > 1)) {
        return;
      }
      if (Bot.Bank.Contains(itemName)) {
        if ((!Bot.Inventory.Contains(itemName) && (Core.InventoryBagFreeSlots <= 0))) {
          this.WarnPotion(itemName, "no free inventory slot is available");
          return;
        }
        Bot.Bank.EnsureToInventory(itemName);
        Bot.Wait.ForTrue((() => Bot.Inventory.Contains(itemName)), 20);
        if ((Bot.Inventory.GetQuantity(itemName) > 1)) {
          return;
        }
      }
      if (((requiredAlchemyRank > 0) && !Bot.Reputation.HasRank("Alchemy", requiredAlchemyRank))) {
        this.WarnPotion(itemName, `Alchemy rank ${requiredAlchemyRank} is required`);
        return;
      }
      if ((!(!(requiredFaction) || String(requiredFaction).trim().length === 0) && !Bot.Reputation.HasRank(requiredFaction, requiredFactionRank))) {
        this.WarnPotion(itemName, `${requiredFaction} rank ${requiredFactionRank} is required`);
        return;
      }
      let requiredSlots = 0;
      if (!Bot.Inventory.Contains(itemName)) {
        requiredSlots++;
      }
      if (!Bot.Inventory.Contains(voucherName)) {
        requiredSlots++;
      }
      if ((Core.InventoryBagFreeSlots < requiredSlots)) {
        this.WarnPotion(itemName, `${requiredSlots} free inventory slots are required`);
        return;
      }
      if (Bot.Bank.Contains(voucherName)) {
        Bot.Bank.EnsureToInventory(voucherName);
        Bot.Wait.ForTrue((() => Bot.Inventory.Contains(voucherName)), 20);
      }
      let missingVouchers = (voucherQuantity - Bot.Inventory.GetQuantity(voucherName));
      if ((missingVouchers < 0)) {
        (missingVouchers = 0);
      }
      let requiredGold = (missingVouchers * voucherCost);
      if ((Bot.Player.Gold() < requiredGold)) {
        this.WarnPotion(itemName, `${requiredGold} gold is required`);
        return;
      }
      Core.Join("alchemyacademy");
      Bot.Shops.Load(2036);
      if ((!Bot.Shops.IsLoaded || (Bot.Shops.ID !== 2036))) {
        this.WarnPotion(itemName, "the potion shop could not be loaded");
        return;
      }
      if ((missingVouchers > 0)) {
        Core.BuyItem("alchemyacademy", 2036, voucherName, voucherQuantity);
        Bot.Wait.ForTrue((() => (Bot.Inventory.GetQuantity(voucherName) >= voucherQuantity)), 20);
      }
      if ((Bot.Inventory.GetQuantity(voucherName) < voucherQuantity)) {
        this.WarnPotion(itemName, "the required vouchers could not be purchased");
        return;
      }
      Core.BuyItem("alchemyacademy", 2036, itemName, targetQuantity);
      Bot.Wait.ForTrue((() => (Bot.Inventory.GetQuantity(itemName) >= targetQuantity)), 20);
      if ((Bot.Inventory.GetQuantity(itemName) < targetQuantity)) {
        this.WarnPotion(itemName, "it could not be purchased");
      }
    } catch (ex) {
      Bot.Log(`Potion preparation failed for ${itemName}: ${ex}`);
      this.WarnPotion(itemName, "preparation failed");
    }
  }
  UsePotion(itemName, auraName) {
    try {
      if (!Bot.Map.Name().Equals("fourharbingers", StringComparison.OrdinalIgnoreCase)) {
        Core.Logger("WARNING: Potions will only be used inside fourharbingers.");
        return;
      }
      if (!Bot.Inventory.Contains(itemName)) {
        this.WarnPotion(itemName, "it is not in the inventory");
        return;
      }
      Bot.Inventory.EquipUsableItem(itemName);
      Bot.Wait.ForItemEquip(itemName);
      Bot.Sleep(2000);
      if (!Bot.Inventory.IsEquipped(itemName)) {
        this.WarnPotion(itemName, "it could not be equipped");
        return;
      }
      if (Bot.Self.HasActiveAura(auraName)) {
        return;
      }
      let quantityBefore = Bot.Inventory.GetQuantity(itemName);
      Bot.Skills.UseSkill(5);
      Bot.Sleep(2000);
      Bot.Wait.ForTrue((() => (Bot.Self.HasActiveAura(auraName) || (Bot.Inventory.GetQuantity(itemName) < quantityBefore))), 20);
      if ((!Bot.Self.HasActiveAura(auraName) && (Bot.Inventory.GetQuantity(itemName) >= quantityBefore))) {
        this.WarnPotion(itemName, "its effect could not be verified");
      }
    } catch (ex) {
      Bot.Log(`Potion use failed for ${itemName}: ${ex}`);
      this.WarnPotion(itemName, "use failed");
    }
  }
  RestockPotions(potionNames, getPotions, usePotions) {
    if ((potionNames || []).every((item => (Bot.Inventory.GetQuantity(item) > 1)))) {
      return;
    }
    this.ReturnToSafeRoom();
    getPotions();
    Core.Join("fourharbingers-100000", "Enter", "Spawn");
    usePotions();
  }
  CompleteMergeItems(selectedItems, farmScroll) {
    let targets = Array.from((selectedItems || []).filter((item => this.MergeRecipes.ContainsKey(item))).Distinct(StringComparer.OrdinalIgnoreCase) || []);
    if ((targets.length === 0)) {
      Core.Logger("No Four Harbingers merge items were selected.");
      return true;
    }
    let itemDemand = ({});
    let purchaseCounts = ({});
    let materialRequirements = ({});
    for (const target of __iter(targets)) {
      this.AddMergeDemand(target, 1, itemDemand, purchaseCounts, materialRequirements);
    }
    for (const material of __iter(materialRequirements)) {
      if ((material.Key.Equals(this.GoldVoucher100k, StringComparison.OrdinalIgnoreCase) || material.Key.Equals(this.GoldVoucher500k, StringComparison.OrdinalIgnoreCase))) {
        continue;
      }
      if (!farmScroll(material.Key, material.Value)) {
        Core.Logger(`WARNING: Failed to farm ${material.Key} (${this.OwnedQuantity(material.Key)}/${material.Value}).`, true);
        return false;
      }
    }
    this.ReturnToSafeRoom();
    let voucher100k = this.GetRequirement(materialRequirements, this.GoldVoucher100k);
    let voucher500k = this.GetRequirement(materialRequirements, this.GoldVoucher500k);
    if (!this.BuyGoldVouchers(voucher100k, voucher500k)) {
      return false;
    }
    for (const material of __iter(materialRequirements.Keys)) {
      this.MoveToInventory(material);
    }
    for (const target of __iter(targets.OrderByDescending(this.GetRecipeDepth.bind(this)))) {
      if (!this.AcquireMergeItem(target, false)) {
        return false;
      }
    }
    Core.Logger(`Four Harbingers merge complete: ${(targets || []).join(", ")}.`);
    return true;
  }
  AddMergeDemand(itemName, quantity, itemDemand, purchaseCounts, materialRequirements) {
    let recipe = null;
    if (!this.MergeRecipes.TryGetValue(itemName, null)) {
      if (!materialRequirements.ContainsKey(itemName)) {
        (materialRequirements[itemName] = 0);
      }
      (materialRequirements[itemName] += quantity);
      return;
    }
    let previousDemand = this.GetRequirement(itemDemand, itemName);
    let previousPurchases = this.GetRequirement(purchaseCounts, itemName);
    let totalDemand = (previousDemand + quantity);
    let requiredPurchases = Math.Max(0, (totalDemand - this.OwnedQuantity(itemName)));
    let addedPurchases = (requiredPurchases - previousPurchases);
    (itemDemand[itemName] = totalDemand);
    if ((addedPurchases <= 0)) {
      return;
    }
    (purchaseCounts[itemName] = requiredPurchases);
    for (const requirement of __iter(recipe.Requirements)) {
      this.AddMergeDemand(requirement.Key, (requirement.Value * addedPurchases), itemDemand, purchaseCounts, materialRequirements);
    }
  }
  BuyGoldVouchers(voucher100k, voucher500k) {
    let missing100k = Math.Max(0, (voucher100k - this.OwnedQuantity(this.GoldVoucher100k)));
    let missing500k = Math.Max(0, (voucher500k - this.OwnedQuantity(this.GoldVoucher500k)));
    let requiredGold = (((missing100k * 100000)) + ((missing500k * 500000)));
    if ((Bot.Player.Gold() < requiredGold)) {
      Core.Logger(`WARNING: The selected Four Harbingers merge items require ${requiredGold} Gold for missing vouchers.`, true);
      return false;
    }
    this.MoveToInventory(this.GoldVoucher100k);
    this.MoveToInventory(this.GoldVoucher500k);
    if (((voucher100k > 0) && (Bot.Inventory.GetQuantity(this.GoldVoucher100k) < voucher100k))) {
      Core.BuyItem("fourharbingers", 2762, this.GoldVoucher100k, voucher100k);
    }
    if (((voucher500k > 0) && (Bot.Inventory.GetQuantity(this.GoldVoucher500k) < voucher500k))) {
      Core.BuyItem("fourharbingers", 2762, this.GoldVoucher500k, voucher500k);
    }
    if (((Bot.Inventory.GetQuantity(this.GoldVoucher100k) < voucher100k) || (Bot.Inventory.GetQuantity(this.GoldVoucher500k) < voucher500k))) {
      Core.Logger("WARNING: The required Four Harbingers Gold Vouchers could not be purchased.", true);
      return false;
    }
    return true;
  }
  AcquireMergeItem(itemName, isRequirement) {
    let recipe = null;
    if (Core.CheckInventory(itemName, false)) {
      if (isRequirement) {
        this.MoveToInventory(itemName);
      }
      return true;
    }
    if (!this.MergeRecipes.TryGetValue(itemName, null)) {
      return false;
    }
    for (const requirement of __iter(recipe.Requirements.Keys)) {
      if ((this.MergeRecipes.ContainsKey(requirement) && !this.AcquireMergeItem(requirement, true))) {
        return false;
      }
    }
    Core.BuyItem("fourharbingers", 2762, itemName);
    if (!Core.CheckInventory(itemName, false)) {
      Core.Logger(`WARNING: ${itemName} could not be merged.`, true);
      return false;
    }
    return true;
  }
  MoveToInventory(itemName) {
    if ((!Bot.Inventory.Contains(itemName) && Bot.Bank.Contains(itemName))) {
      Bot.Bank.EnsureToInventory(itemName);
      Bot.Wait.ForTrue((() => Bot.Inventory.Contains(itemName)), 20);
    }
  }
  OwnedQuantity(itemName) {
    return (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).filter((item => item.Name.Equals(itemName, StringComparison.OrdinalIgnoreCase))).Sum((item => item.Quantity));
  }
  GetRecipeDepth(itemName) {
    let recipe = null;
    if (!this.MergeRecipes.TryGetValue(itemName, null)) {
      return 0;
    }
    let depth = 1;
    for (const requirement of __iter(recipe.Requirements.Keys)) {
      (depth = Math.Max(depth, (1 + this.GetRecipeDepth(requirement))));
    }
    return depth;
  }
  GetRequirement(requirements, itemName) {
    let quantity = null;
    if (requirements.TryGetValue(itemName, null)) {
      return quantity;
    }
    return 0;
  }
  CreateMergeRecipes() {
    let recipes = ({});
    this.AddRecipe(recipes, "Celestial Dragon of Time", [this.GoldVoucher100k, 10], ["Scroll of the Heretic", 10]);
    this.AddRecipe(recipes, "Infernal Dragon of Time", [this.GoldVoucher100k, 10], ["Scroll of the Heretic", 10]);
    this.AddRecipe(recipes, "Harbinger of War", [this.GoldVoucher100k, 10], ["Scroll of the Preacher", 20]);
    this.AddRecipe(recipes, "Harbinger of Famine", [this.GoldVoucher100k, 10], ["Scroll of the Benevolent", 20]);
    this.AddRecipe(recipes, "Harbinger of Death", [this.GoldVoucher100k, 10], ["Scroll of the Innocent", 20]);
    this.AddRecipe(recipes, "Harbinger of Conquest", [this.GoldVoucher100k, 10], ["Scroll of the Wanderer", 20]);
    this.AddRecipe(recipes, "Bow of Halosis", [this.GoldVoucher100k, 4], ["Scroll of the Wanderer", 4]);
    this.AddRecipe(recipes, "Halosis\u0027 Divine Wheel", [this.GoldVoucher100k, 2], ["Scroll of the Wanderer", 2]);
    this.AddRecipe(recipes, "Wings of Mors", [this.GoldVoucher100k, 2], ["Scroll of the Innocent", 2]);
    this.AddRecipe(recipes, "Bello\u0027s Armaments", [this.GoldVoucher100k, 2], ["Scroll of the Preacher", 2]);
    this.AddRecipe(recipes, "Bello\u0027s Braziers", ["Bello\u0027s Brazier", 1], [this.GoldVoucher100k, 2], ["Scroll of the Preacher", 2]);
    this.AddRecipe(recipes, "Bello\u0027s Sanctified Braziers", ["Bello\u0027s Sanctified Brazier", 1], [this.GoldVoucher100k, 2], ["Scroll of the Preacher", 2]);
    this.AddRecipe(recipes, "Hunting Bow of Halosis", ["Bow of Halosis", 1], [this.GoldVoucher100k, 2], ["Scroll of the Wanderer", 2]);
    this.AddRecipe(recipes, "Poise of Halosis", [this.GoldVoucher100k, 2], ["Scroll of the Wanderer", 2]);
    this.AddRecipe(recipes, "Poise of Fames", [this.GoldVoucher100k, 2], ["Scroll of the Benevolent", 2]);
    this.AddRecipe(recipes, "Poise of Mors", [this.GoldVoucher100k, 2], ["Scroll of the Innocent", 2]);
    this.AddRecipe(recipes, "Poise of Bello", [this.GoldVoucher100k, 2], ["Scroll of the Preacher", 2]);
    this.AddRecipe(recipes, "Infernal Dragon of Time Hood", [this.GoldVoucher100k, 2], ["Scroll of the Heretic", 2]);
    this.AddRecipe(recipes, "Celestial Dragon of Time Hood", [this.GoldVoucher100k, 2], ["Scroll of the Heretic", 2]);
    this.AddRecipe(recipes, "Bello\u0027s Brazier", [this.GoldVoucher100k, 4], ["Scroll of the Preacher", 4]);
    this.AddRecipe(recipes, "Fames\u0027 Barren Scale", [this.GoldVoucher100k, 4], ["Scroll of the Benevolent", 4]);
    this.AddRecipe(recipes, "Bello\u0027s Sanctified Brazier", [this.GoldVoucher100k, 4], ["Scroll of the Preacher", 4]);
    this.AddRecipe(recipes, "Nightstar Companion", ["Celestial Dragon of Time", 1], ["Infernal Dragon of Time", 1], ["Harbinger of Conquest", 1], ["Harbinger of Death", 1], ["Harbinger of Famine", 1], ["Harbinger of War", 1], [this.GoldVoucher500k, 30]);
    this.AddRecipe(recipes, "Scythe of Mors", [this.GoldVoucher100k, 4], ["Scroll of the Innocent", 4]);
    return recipes;
  }
  AddRecipe(recipes, itemName, requirements) {
    (recipes[itemName] = __singleton("MergeRecipe"));
  }
  RefreshPotion(itemName, auraName) {
    if ((((Bot.Player.InCombat() && Bot.Inventory.IsEquipped(itemName)) && !Bot.Self.HasActiveAura(auraName)) && Bot.Skills.CanUseSkill(5))) {
      Bot.Skills.UseSkill(5);
    }
  }
  HasMonsterAura(mapID, auraName) {
    try {
      let auras = JsonConvert.DeserializeObject(Bot.Target.GetMonsterAura(mapID));
      if ((auras == null)) {
        return false;
      }
      return (auras || []).some((a => a.Name.Equals(auraName, StringComparison.OrdinalIgnoreCase)));
    } catch (_err) {
      return false;
    }
  }
  WarnEnhancementFallback(message) {
    Core.Logger(`WARNING: ${message} The script may fail.`, true);
  }
  WarnPotion(itemName, reason) {
    Core.Logger(`WARNING: ${itemName} was skipped because ${reason}. Continuing without it.`);
  }
};
CoreFourHarbingers.FarmMode = FarmMode;
CoreFourHarbingers.prototype.FarmMode = FarmMode;
CoreFourHarbingers.CreateMergeRecipes = (...__a) => __singleton("CoreFourHarbingers").CreateMergeRecipes(...__a);
CoreFourHarbingers.AddRecipe = (...__a) => __singleton("CoreFourHarbingers").AddRecipe(...__a);

var MergeRecipe = globalThis.MergeRecipe = class MergeRecipe {
  constructor() {
  }
  get Requirements() { return this.__p_Requirements ?? ({}); }
  set Requirements(v) { this.__p_Requirements = v; }
};

