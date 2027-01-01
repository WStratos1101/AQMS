// Transpiled by AQMS Roslyn AST Transpiler from CoreAdvanced.cs
if (typeof Include === "function") Include("CoreFarms.js");

var Auras = globalThis.Auras = { Shapeshifted: 0, stuff2: 1 };
var GenericGearBoost = globalThis.GenericGearBoost = { cp: 0, gold: 1, rep: 2, exp: 3, dmgAll: 4 };
var RacialGearBoost = globalThis.RacialGearBoost = { None: 0, Chaos: 1, Dragonkin: 2, Drakath: 3, Elemental: 4, Human: 5, Orc: 6, Undead: 7 };
var EnhancementType = globalThis.EnhancementType = { Fighter: 2, Thief: 3, Hybrid: 5, Wizard: 6, Healer: 7, SpellBreaker: 8, Lucky: 9 };
var CapeSpecial = globalThis.CapeSpecial = { None: 0, Forge: 10, Absolution: 11, Avarice: 12, Vainglory: 24, Penitence: 29, Lament: 30 };
var WeaponSpecial = globalThis.WeaponSpecial = { None: 0, Forge: 1, Spiral_Carve: 2, Awe_Blast: 3, Health_Vamp: 4, Mana_Vamp: 5, Powerword_Die: 6, Lacerate: 7, Smite: 8, Valiance: 9, Arcanas_Concerto: 10, Acheron: 11, Elysium: 12, Praxis: 13, Dauntless: 14, Ravenous: 15 };
var HelmSpecial = globalThis.HelmSpecial = { None: 0, Forge: 10, Vim: 25, Examen: 26, Anima: 28, Pneuma: 27, Hearty: 32 };
var mergeOptionsEnum = globalThis.mergeOptionsEnum = { all: 0, acOnly: 1, mergeMats: 2, select: 3 };
var CoreAdvanced = globalThis.CoreAdvanced = class CoreAdvanced {
  constructor() {
    this.MergeItemisinShopExceptions = [];
    this.miscCatagories = [ItemCategory.Note, ItemCategory.Item, ItemCategory.QuestItem, ItemCategory.ServerUse];
    this.externalItem = ({});
    this.externalQuant = 0;
    this.matsOnly = false;
    this.MaxStackOneItems = [];
    this.AltFarmItems = [];
    this.MergeOptions = [CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({}), ({})];
    this.OptionsStorage = "MergeOptionStorage";
    this.ReEquippedItems = [];
    this.ReEnhanceAfter = EnhancementType.Lucky;
    this.ReCEnhanceAfter = CapeSpecial.None;
    this.ReHEnhanceAfter = HelmSpecial.None;
    this.ReWEnhanceAfter = WeaponSpecial.None;
    this.EnhanceableCatagories = [ItemCategory.Sword, ItemCategory.Axe, ItemCategory.Dagger, ItemCategory.Gun, ItemCategory.HandGun, ItemCategory.Rifle, ItemCategory.Bow, ItemCategory.Mace, ItemCategory.Gauntlet, ItemCategory.Polearm, ItemCategory.Staff, ItemCategory.Wand, ItemCategory.Whip, ItemCategory.Class, ItemCategory.Helm, ItemCategory.Cape];
    this.WeaponCatagories = (this.EnhanceableCatagories || []).slice(0, 12);
    this.Bot = Bot;
    this.Core = Core;
  }
  get _instance() { return __singleton("CoreAdvanced"); }
  set _instance(_v) {}
  get ReEnhanceAfter() { return __singleton("EnhancementType"); }
  set ReEnhanceAfter(_v) {}
  get ReCEnhanceAfter() { return __singleton("CapeSpecial"); }
  set ReCEnhanceAfter(_v) {}
  get ReHEnhanceAfter() { return __singleton("HelmSpecial"); }
  set ReHEnhanceAfter(_v) {}
  get ReWEnhanceAfter() { return __singleton("WeaponSpecial"); }
  set ReWEnhanceAfter(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Instance() { return __singleton("CoreAdvanced"); }
  set Instance(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  __ov_BuyItem_0(map, shopID, itemName, quant = 1, shopItemID = 0, index = 0, Log = true) {
    if (Core.CheckInventory(itemName, quant)) {
      return;
    }
    Core.Join(map);
    Bot.Wait.ForMapLoad(map);
    Core.JumpWait();
    let shopItems = Core.GetShopItems(map, shopID);
    let item = Core.parseShopItem(shopItems, shopID, itemName, shopItemID);
    if ((item == null)) {
      return;
    }
    let shopQuant = ((item.Quantity > 0) ? item.Quantity : 1);
    this._BuyItem(map, shopID, item, quant, shopQuant, shopItemID, index, Log);
  }
  __ov_BuyItem_1(map, shopID, itemID, quant = 1, shopQuant = 1, shopItemID = 0, index = 0, Log = true) {
    if (Core.CheckInventory(itemID, quant)) {
      return;
    }
    if (((Core.InventoryBagFreeSlots <= 0) && !Bot.Inventory.Contains(itemID))) {
      if (Log) {
        Core.Logger("\u274C Inventory full, cannot buy items.");
      }
      return;
    }
    Core.Join(map);
    Bot.Wait.ForMapLoad(map);
    Core.JumpWait();
    if ((Bot.Player.InCombat() || Bot.Player.HasTarget)) {
      Core.JumpWait();
      Bot.Wait.ForCombatExit();
    }
    let shopItems = Core.GetShopItems(map, shopID);
    let item = Core.parseShopItem(shopItems, shopID, itemID, shopItemID);
    if ((item == null)) {
      if (Log) {
        Core.Logger(`❌ Item ${itemID} not found in shop ${shopID} on ${map}`);
      }
      return;
    }
    if ((!(!(item.CategoryString) || String(item.CategoryString).trim().length === 0) && (Core.CategoryStrings || []).includes(item.CategoryString))) {
      if (((Bot.House.FreeSlots <= 0) && !Bot.House.Contains(itemID))) {
        Core.BankACHouseItems();
      }
      if (((Bot.House.FreeSlots <= 0) && !Bot.House.Contains(itemID))) {
        if (Log) {
          Core.Logger("\u274C House full, cannot store this item.");
        }
        return;
      }
    }
    let effectiveShopQuant = ((item.Quantity > 0) ? item.Quantity : shopQuant);
    this._BuyItem(map, shopID, item, quant, effectiveShopQuant, shopItemID, index, Log);
  }
  BuyItem(...__a) {
    const __n = __a.length;
    if (__n >= 3 && __n <= 7 && typeof __a[0] === "string") return this.__ov_BuyItem_0(...__a);
    if (__n >= 3 && __n <= 8 && typeof __a[0] === "string") return this.__ov_BuyItem_1(...__a);
    if (__n >= 3 && __n <= 7) return this.__ov_BuyItem_0(...__a);
    if (__n >= 3 && __n <= 8) return this.__ov_BuyItem_1(...__a);
    return this.__ov_BuyItem_1(...__a);
  }
  _BuyItem(map, shopID, item, quant = 1, shopQuant = 1, shopItemID = 1, index = 0, Log = true) {
    let itemStack = ((item.Quantity > 0) ? item.Quantity : 1);
    if ((item.Requirements != null)) {
      for (const req of __iter(item.Requirements)) {
        let stacksNeeded = Math.Ceiling((quant / itemStack));
        let totalNeeded = (stacksNeeded * req.Quantity);
        if (Core.CheckInventory(req.ID, totalNeeded)) {
          continue;
        }
        if ((req.Name || []).includes("Gold Voucher")) {
          this.Farm.Voucher(req.Name, totalNeeded);
          continue;
        }
        if ((req.Name === "Dragon Runestone")) {
          this.Farm.DragonRunestone(totalNeeded);
          continue;
        }
        while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, totalNeeded))) {
          if ((Bot.Map.Name() !== map)) {
            Core.Join(map);
          }
          let shopReqItem = ((Core.GetShopItems(map, shopID) || []).find((x => (x.ID === req.ID))) ?? null);
          if ((shopReqItem != null)) {
            this.BuyItem(map, shopID, req.ID, totalNeeded, shopReqItem.ShopItemID, Log);
          } else {
            Core.Logger((`Missing requirement: ${req.Name} [${req.ID}] in shop ${shopID} on map ${map}. ` + `It may be a drop, daily, or special item.`));
            return;
          }
        }
      }
    }
    this.GetItemReq(item, quant);
    if ((Bot.Map.Name() !== map)) {
      Core.Join(map);
    }
    let shopItems = Array.from((Core.GetShopItems(map, shopID) || []).filter((x => (((x.ID === item.ID) && !((x.Coins && (x.Cost > 0)))) && ((((__c => __c == null ? null : (__c || []).every((r => Core.CheckInventory(r.ID, r.Quantity))))(item.Requirements)) ?? true))))) || []);
    let mainItem = ((shopItems.length > index) ? shopItems[index] : ((shopItems || [])[0] ?? null));
    if ((mainItem == null)) {
      Core.Logger(`❌ Failed to find ${item.Name} in shop ${shopID} on map ${map}`);
      return;
    }
    let currentStock = (Bot.Inventory.Items.Concat(Bot.Bank.Items).Concat(Bot.House.Items).Concat(Bot.TempInv.Items) || []).filter((x => (x.ID === mainItem.ID))).Sum((x => x.Quantity));
    let buyAmount = Core._CalcBuyQuantity(mainItem, quant);
    if ((buyAmount <= 0)) {
      Core.Logger(`Cannot buy ${mainItem.Name}, max stack reached (${currentStock}/${mainItem.MaxStack})`);
      return;
    }
    Core.BuyItem(map, shopID, mainItem.ID, buyAmount, ((mainItem.ShopItemID !== 1) ? mainItem.ShopItemID : shopItemID), index, Log);
    Core.Sleep();
    if (!Core.CheckInventory(mainItem.ID, quant)) {
      Core.Logger(`❌ Failed to buy ${mainItem.Name} (${quant}x)`);
      for (const req of __iter((mainItem.Requirements || []).filter((r => ((r != null) && !Core.CheckInventory(r.ID, r.Quantity)))))) {
        Core.Logger(`⚠️ Missing requirement: ${req.Name} x${req.Quantity}`);
      }
    }
  }
  GetItemReq(item, quant = 1) {
    if (((item?.Requirements) == null)) {
      Core.Logger("Invalid item or missing requirements.");
      return;
    }
    if ((((!(!(item.Faction) || String(item.Faction).trim().length === 0) && (item.Faction !== "None")) && (item.RequiredReputation > 0)) && (this.Farm.FactionRank(item.Faction) < item.RequiredReputation))) {
      Core.Logger(`Farming reputation for ${item.Faction} (Required: ${item.RequiredReputation})`);
      this.runRep(item.Faction, Core.PointsToLevel(item.RequiredReputation));
    }
    if ((item.Level > Bot.Player.Level())) {
      Core.Logger(`Farming experience to reach level ${item.Level}`);
      this.Farm.Experience(Math.Min(item.Level, 100));
    }
    if ((!item.Coins && (item.Cost > 0))) {
      let GoldtoFarm = Math.Min((item.Cost * quant), 100000000);
      this.Farm.Gold(GoldtoFarm);
    }
    if ((item.Requirements || []).some((x => ((x != null) && String(x.Name || "").toLowerCase().startsWith(String("Gold Voucher" || "").toLowerCase()))))) {
      for (const req of __iter((item.Requirements || []).filter((x => ((x != null) && String(x.Name || "").toLowerCase().startsWith(String("Gold Voucher" || "").toLowerCase())))))) {
        this.Farm.Voucher(req.Name, req.Quantity);
      }
    }
    if (((item.Requirements != null) && (item.Requirements || []).some((x => ((x != null) && String(x.Name || "").toLowerCase().startsWith(String("Dragon Runestone" || "").toLowerCase())))))) {
      let runestoneReq = ((item.Requirements || []).find((x => ((x != null) && (x.Name === "Dragon Runestone")))) ?? null);
      if ((runestoneReq != null)) {
        this.Farm.DragonRunestone(runestoneReq.Quantity);
      }
    }
    if ((item.Requirements != null)) {
      for (const req of __iter((item.Requirements || []).filter((x => (((x != null) && x.Temp) && (x.Quantity > Bot.TempInv.GetQuantity(x.ID))))))) {
        Core.Logger(`Temp item: ${req.Name}, quant needed: ${req.Quantity}... did the bot not farm them?`);
      }
    }
  }
  runRep(faction, rank) {
    (faction = String(faction || "").replaceAll(" ", ""));
    let farmClass = this.Farm.GetType();
    let theMethod = farmClass.GetMethod((faction + "REP"));
    if ((theMethod == null)) {
      Core.Logger((("Failed to find " + faction) + "REP. Make sure you have the correct name and capitalization."));
      return;
    }
    try {
      switch (String(faction || "").toLowerCase()) {
        case "alchemy":
        case "blacksmith":
          theMethod.Invoke(this.Farm, [rank, true]);
          break;
        case "bladeofawe":
          theMethod.Invoke(this.Farm, [rank, false]);
          break;
        default:
          theMethod.Invoke(this.Farm, [rank]);
          break;
      }
    } catch (_err) {
      Core.Logger(`Faction ${faction} has invalid paramaters, please report`, true, true);
    }
  }
  StartBuyAllMerge(map, shopID, findIngredients, buyOnlyThis = null, itemBlackList = null, buyMode = null, Group = "First", ShopItemID = 0, Log = true) {
    const __self = this;
    if (((((buyOnlyThis == null) && (buyMode == null)) && (Bot.Config != null)) && !Bot.Config.Get(CoreBots.Instance.SkipOptions))) {
      Bot.Config.Configure();
    }
    let mode = 0;
    if ((buyOnlyThis != null)) {
      (mode = mergeOptionsEnum.all);
    } else {
      if ((buyMode != null)) {
        (mode = buyMode);
      } else {
        if (((Bot.Config != null) && (Bot.Config.MultipleOptions || []).some((o => (o.Value || []).some((x => ((x.Category === "Generic") && (x.Name === "mode")))))))) {
          (mode = Bot.Config.Get("Generic", "mode"));
        } else {
          Core.Logger("Invalid setup detected for StartBuyAllMerge. Please report", true, true);
        }
      }
    }
    (this.matsOnly = (mode === 2));
    let uniqueItemIds = [];
    let shopItems = Array.from((((Core.GetShopItems(map, shopID).GroupBy((item => ({ p0: item.Name, p1: item.ID, p2: item.ShopItemID }))) || []).map((group => { let orderedGroup = group.OrderBy((item => (item.ShopItemID !== ((group || [])[0] ?? null).ShopItemID))); return ((Group === "First") ? ((orderedGroup || [])[0] ?? null) : orderedGroup.Last());  })) || []).filter((x => !String(String(x.Name || "").toLowerCase() || "").toLowerCase().endsWith(String("insignia" || "").toLowerCase()))) || []).filter((x => !(uniqueItemIds || []).includes(x.ID))) || []);
    (uniqueItemIds = []);
    let items = [];
    let memSkipped = false;
    for (const item of __iter(shopItems)) {
      if ((((this.miscCatagories || []).includes(item.Category) || ((!(!(buyOnlyThis) || String(buyOnlyThis).trim().length === 0) && (buyOnlyThis !== item.Name)))) || (((itemBlackList != null) && (itemBlackList || []).some((x => (String(x || "").toLowerCase() === String(item.Name || "").toLowerCase()))))))) {
        continue;
      }
      if (((Core.IsMember || !item.Upgrade) || (item.Requirements || []).some((x => ((x != null) && (Bot.Shops.Items || []).some((x => (((x != null) && x.Upgrade) && !Core.IsMember)))))))) {
        if ((mode === 3)) {
          if (Bot.Config.Get("Select", `${item.ID}`)) {
            (items.push(item));
          }
        } else {
          if ((mode !== 1)) {
            (items.push(item));
          } else {
            if (item.Coins) {
              (items.push(item));
            }
          }
        }
      } else {
        if (((mode === 3) && Bot.Config.Get("Select", `${item.ID}`))) {
          Core.Logger(`"${item.Name}" will be skipped, as you aren't a member.`);
          (memSkipped = true);
        }
      }
    }
    if ((items.length <= 0)) {
      HandleNoItemsFound(mode, memSkipped);
      return;
    }
    let acquiredItems = ({});
    let t = 0;
    for (const item of __iter(items)) {
      if (Core.CheckInventory(item.ID, false)) {
        Core.Logger(`${item.Name} Owned x${Bot.Inventory.GetQuantity(item.ID)}/${1}`);
        continue;
      }
      if ((item.Upgrade && !Core.IsMember)) {
        Core.Logger(`Skipping ${item.Name} [${item.ID}] as it is member-only.`);
        continue;
      }
      if (!this.matsOnly) {
        Core.Logger(`Farming to buy ${item.Name} (#${t++}/${items.length})`);
      }
      ProcessItemWithDependencies(item, 1, map, shopID, findIngredients, 0, acquiredItems);
      EnsureShopLoaded(map, shopID);
      if ((item.Requirements || []).every((x => ((x != null) && Core.CheckInventory(x.ID, x.Quantity))))) {
        if (!this.matsOnly) {
          Core.Logger(`Buying ${item.Name} (#${t}/${items.length})`);
        }
        this.BuyItem(map, shopID, item.ID, item.ShopItemID, Log);
        Bot.Wait.ForPickup(item.ID);
        if (!Core.CheckInventory(item.ID, item.Quantity)) {
          let missing = ((item.Requirements || []).filter((x => ((x != null) && !Core.CheckInventory(x.ID, x.Quantity)))) || []).map((x => `"${x.Name} x${x.Quantity}"`));
          Core.Logger(`Failed to meet requirements for ${item.Name} [${item.ID}] due to missing: ${(missing || []).join(", ")}.`);
        }
      }
    }
    function EnsureShopLoaded(map, shopID) {
      if ((map == null)) {
        Core.Logger("Map is null, unable to load shop.");
        return false;
      }
      Core.Join(map);
      Bot.Wait.ForMapLoad(map);
      while ((!Bot.ShouldStop() && (Bot.Shops.ID !== shopID))) {
        Bot.Shops.Load(shopID);
        Bot.Wait.ForActionCooldown(GameActions.LoadShop);
        Bot.Wait.ForTrue((() => (Bot.Shops.IsLoaded && (Bot.Shops.ID === shopID))), 20);
        Core.Sleep(1000);
        if ((Bot.Shops.ID === shopID)) {
          return true;
        }
      }
      return true;
    }
    function ProcessItemWithDependencies(item, quantity, map, shopID, findIngredients, depth = 0, acquiredItems = null) {
      (acquiredItems = acquiredItems ?? []);
      let MAX_DEPTH = 15;
      if ((depth > MAX_DEPTH)) {
        Core.Logger(`Max recursion depth reached for ${item.Name}`);
        return;
      }
      if ((item == null)) {
        Core.Logger("Item is null, cannot process.");
        return;
      }
      if (Core.CheckInventory(item.ID, quantity)) {
        return;
      }
      EnsureShopLoaded(map, shopID);
      let shopItem = ((Bot.Shops.Items || []).find((x => (x.ID === item.ID))) ?? null);
      if ((shopItem == null)) {
        Core.Logger("ShopItem Returned null.. some how", "ProcessItemWithDependencies");
        return;
      }
      for (const req of __iter(shopItem.Requirements)) {
        if ((req == null)) {
          continue;
        }
        let requiredQty = (req.Quantity * quantity);
        Core.FarmingLogger(req.Name, requiredQty);
        if (Core.CheckInventory(req.ID, requiredQty)) {
          Core.Logger(`${req.Name} Owned x${Bot.Inventory.GetQuantity(req.ID)}/${requiredQty}`);
          continue;
        }
        EnsureShopLoaded(map, shopID);
        let reqInShop = ((Bot.Shops.Items || []).find((x => (x.ID === req.ID))) ?? null);
        if (((req != null) && (__self.MergeItemisinShopExceptions || []).includes(req.Name))) {
          Core.Logger(`${req.Name} [${req.ID}] is in merge exceptions, using merge script.`);
          (__self.externalItem = req);
          (__self.externalQuant = requiredQty);
          Core.AddDrop(__self.externalItem.ID);
          findIngredients();
          Bot.Wait.ForPickup(req.ID);
          (acquiredItems[req.ID] = Bot.Inventory.GetQuantity(req.ID));
          continue;
        }
        if ((((__c => __c == null ? null : (__c || []).includes("Dragon Runestone"))(req.Name)) === true)) {
          Core.Logger(`Farming Dragon Runestone x${requiredQty}`);
          __self.Farm.DragonRunestone(requiredQty);
        }
        if ((((__c => __c == null ? null : (__c || []).includes("Gold Voucher"))(req.Name)) === true)) {
          Core.Logger(`Farming Gold Voucher x${requiredQty}`);
          __self.Farm.Voucher(req.Name, requiredQty);
        }
        if ((reqInShop != null)) {
          Core.Logger(`Requirement "${reqInShop.Name}" [${reqInShop.ID}] is in shop.`, "ProcessItemWithDependencies");
          (requiredQty = Math.Min(requiredQty, reqInShop.MaxStack));
          if (((reqInShop.Requirements.length === 0) && ((((reqInShop.Coins && (reqInShop.Cost <= 0))) || !reqInShop.Coins)))) {
            if ((reqInShop.Upgrade && !Bot.Player.IsMember())) {
              Core.Logger(`${reqInShop.Name} is MEMBERS ONLY, you are not.... we can't buy it >.>`);
              return;
            } else {
              {
                __self.BuyItem(map, shopID, reqInShop.ID, requiredQty, reqInShop.ShopItemID);
              }
            }
            Bot.Wait.ForPickup(reqInShop.ID);
          } else {
            if ((reqInShop.Requirements.length > 0)) {
              ProcessItemWithDependencies(reqInShop, requiredQty, map, shopID, findIngredients, (depth + 1), acquiredItems);
              Bot.Wait.ForPickup(req.ID);
            }
          }
        } else {
          (__self.externalItem = req);
          (__self.externalQuant = requiredQty);
          Core.AddDrop(__self.externalItem.ID);
          Core.Logger(`${__self.externalItem.Name} [${__self.externalItem.ID}] not in shop, using merge script.`);
          findIngredients();
          Bot.Wait.ForPickup(req.ID);
        }
        if (!Core.CheckInventory(req.ID, requiredQty)) {
          Core.Logger(`Warning: Failed to acquire ${req.Name} x${requiredQty}.`);
        }
      }
      EnsureShopLoaded(map, shopID);
      if ((shopItem.Requirements || []).every((x => Core.CheckInventory(x.ID, x.Quantity)))) {
        __self.BuyItem(map, shopID, shopItem.ID, quantity, shopItem.ShopItemID);
      }
    }
    function HandleNoItemsFound(mode, memSkipped) {
      if ((buyOnlyThis != null)) {
        return;
      }
      switch (mode) {
        case 0:
        case 2:
          Core.Logger("The bot fetched 0 items to farm. Something must have gone wrong.");
          break;
        case 1:
          if ((shopItems || []).every((x => !x.Coins))) {
            Core.Logger("The bot fetched 0 items to farm. This is because none of the items in this shop are AC tagged.");
          } else {
            Core.Logger("The bot fetched 0 items to farm. Something must have gone wrong. Try re-checking your options, if you picked specificly items, then you\u0027ll want stop the script (if it isnt) and change the \u0060Mode\u0060 to \u0060Select\u0060, and rerun this script");
          }
          break;
        case 3:
          if (memSkipped) {
            Core.Logger("The bot fetched 0 items to farm. This is because you aren\u0027t a member.");
          } else {
            Core.Logger("The bot fetched 0 items to farm. Something must have gone wrong. Try re-checking your options, if you picked specificly items, then you\u0027ll want stop the script (if it isnt) and change the \u0060Mode\u0060 to \u0060Select\u0060, and rerun this script");
          }
          break;
      }
    }
  }
  __ov_BoostKillMonster_0(map, cell, pad, monster, item = "", quant = 1, isTemp = true, log = true, publicRoom = false) {
    if (((item !== "") && Core.CheckInventory(item, quant))) {
      return;
    }
    Core.Join(map, cell, pad, publicRoom);
    Core.KillMonster(map, cell, pad, monster, item, quant, isTemp, log, publicRoom);
    this.GearStore(true);
  }
  __ov_BoostKillMonster_1(map, cell, pad, monsterID, item = "", quant = 1, isTemp = true, log = true, publicRoom = false) {
    if (((item !== "") && Core.CheckInventory(item, quant))) {
      return;
    }
    Core.Join(map, cell, pad, publicRoom);
    Core.KillMonster(map, cell, pad, monsterID, item, quant, isTemp, log, publicRoom);
    this.GearStore(true);
  }
  BoostKillMonster(...__a) {
    const __n = __a.length;
    if (__n >= 4 && __n <= 9 && typeof __a[0] === "string") return this.__ov_BoostKillMonster_0(...__a);
    if (__n >= 4 && __n <= 9 && typeof __a[0] === "string") return this.__ov_BoostKillMonster_1(...__a);
    if (__n >= 4 && __n <= 9) return this.__ov_BoostKillMonster_0(...__a);
    if (__n >= 4 && __n <= 9) return this.__ov_BoostKillMonster_1(...__a);
    return this.__ov_BoostKillMonster_0(...__a);
  }
  BoostHuntMonster(map, monster, item = null, quant = 1, isTemp = true, log = true, publicRoom = false) {
    if (((item != null) && Core.CheckInventory(item, quant))) {
      return;
    }
    Core.Join(map, publicRoom);
    Core.HuntMonster(map, monster, item, quant, isTemp, log, publicRoom);
    this.GearStore(true);
  }
  KillUltra(map, cell, pad, monster, item = null, quant = 1, isTemp = true, log = true, publicRoom = true, forAuto = false) {
    if (((item != null) && Core.CheckInventory(item, quant))) {
      return;
    }
    if (((item != null) && !isTemp)) {
      Core.AddDrop(item);
    }
    Core.Join(map, cell, pad, publicRoom);
    Core.Jump(cell, pad);
    if (log) {
      Core.Logger(`Killing Ultra-Boss ${monster} for ${item} (${quant}) [Temp = ${isTemp}]`);
    }
    Bot.Hunt.ForItem(monster, item, quant, isTemp);
    if (!forAuto) {
      this.GearStore(true);
    }
  }
  KillWithAura(map, cell, pad, monster, auraNames, auraReactions = null, item = null, quant = 1, isTemp = false, log = true, ItemToUse = 0, SafeItem = 0, cancellationToken = null) {
    const __self = this;
    let reaction = null;
    if (((item != null) && ((isTemp ? Bot.TempInv.Contains(item, quant) : Core.CheckInventory(item, quant))))) {
      return;
    }
    let lastAuraTrigger = DateTime.MinValue;
    let auraCooldown = TimeSpan.FromSeconds(0);
    (monster = String(monster || "").trim().FormatForCompare());
    (Bot.Events.ExtensionPacketReceived += AuraListener);
    if ((ItemToUse > 0)) {
      let fallbackPotion = 1749;
      let equipSafe = ((SafeItem > 0) ? SafeItem : fallbackPotion);
      if (!Core.CheckInventory(equipSafe)) {
        this.BuyItem("embersea", 1100, fallbackPotion, 10, 1, 17966);
      }
      EquipRetry(equipSafe);
      Core.Equip(ItemToUse);
    }
    if ((item == null)) {
      if (log) {
        Core.Logger(`Killing ${monster}`);
      }
      Bot.Combat.Kill(monster);
    } else {
      if (!isTemp) {
        Core.AddDrop(item);
      }
      if (log) {
        Core.FarmingLogger(item, quant);
      }
      while (((!Bot.ShouldStop() && !Core.CheckInventory(item, quant)) && !cancellationToken.IsCancellationRequested)) {
        while (((!Bot.ShouldStop() && !Bot.Player.Alive()) && !cancellationToken.IsCancellationRequested)) {
        }
        if ((Bot.Map.Name() !== map)) {
          Core.Join(map, cell, pad);
        }
        if ((Bot.Player.Cell() !== cell)) {
          Core.Jump(cell, pad);
        }
        Bot.Combat.Attack(monster);
        Bot.Sleep(500);
        if ((isTemp ? Bot.TempInv.Contains(item, quant) : ((Bot.Inventory.Contains(item, quant) || Bot.Bank.Contains(item, quant))))) {
          break;
        }
      }
    }
    (Bot.Events.ExtensionPacketReceived -= AuraListener);
    function AuraListener(packet) {
      if (cancellationToken.IsCancellationRequested) {
        return;
      }
      if (((packet["params"]?.type) !== "json")) {
        return;
      }
      let data = (packet["params"]?.dataObj);
      if (((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "ct") || ((data?.a) == null))) {
        return;
      }
      if ((data == null)) {
        return;
      }
      for (const a of __iter(data.a)) {
        let auraName = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["nam"])))(__c.aura)))(a));
        if (((!(auraName) || String(auraName).trim().length === 0) || !(auraNames || []).includes(auraName))) {
          continue;
        }
        if (((DateTime.Now - lastAuraTrigger) < auraCooldown)) {
          continue;
        }
        (lastAuraTrigger = DateTime.Now);
        if (((auraReactions != null) && auraReactions.TryGetValue(auraName, null))) {
          Bot.Log(`Invoking reaction for aura: ${auraName}`);
          try {
            ((__c => __c == null ? null : __c.Invoke())(reaction));
          } catch (ex) {
            Core.Logger(`Exception during aura reaction '${auraName}': ${ex}`);
          }
        } else {
          switch (auraName) {
            case "Shapeshifted":
              Bot.Log(`Detected aura (switch fallback): ${auraName}`);
              break;
            default:
              Core.Logger(`Unhandled aura (switch fallback): ${auraName}`);
              break;
          }
        }
        break;
      }
    }
    function EquipRetry(id) {
      Core.Equip(id);
      Bot.Wait.ForTrue((() => Bot.Inventory.IsEquipped(id)), 20);
      Bot.Sleep(2000);
      Core.Equip(id);
      Bot.Sleep(2000);
    }
  }
  __ov_RankUpClass_0(className, gearRestore = true) {
    return this.RankUpClassInternal(className, null, gearRestore);
  }
  __ov_RankUpClass_1(itemId, gearRestore = true) {
    return this.RankUpClassInternal(null, itemId, gearRestore);
  }
  __ov_RankUpClass_2(className, itemid, gearRestore = true) {
    if ((itemid > 0)) {
      this.RankUpClass(itemid, gearRestore);
    } else {
      this.RankUpClass(className, gearRestore);
    }
  }
  RankUpClass(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 2 && typeof __a[0] === "string") return this.__ov_RankUpClass_0(...__a);
    if (__n >= 1 && __n <= 2 && typeof __a[0] === "number") return this.__ov_RankUpClass_1(...__a);
    if (__n >= 2 && __n <= 3 && typeof __a[0] === "string") return this.__ov_RankUpClass_2(...__a);
    if (__n >= 1 && __n <= 2) return this.__ov_RankUpClass_0(...__a);
    if (__n >= 1 && __n <= 2) return this.__ov_RankUpClass_1(...__a);
    if (__n >= 2 && __n <= 3) return this.__ov_RankUpClass_2(...__a);
    return this.__ov_RankUpClass_2(...__a);
  }
  RankUpClassInternal(className, itemId, gearRestore) {
    const __self = this;
    if ((className === "(Current)")) {
      let currentName = (Bot.Player.CurrentClass?.Name);
      if ((!(currentName) || String(currentName).trim().length === 0)) {
        Core.Logger("CurrentClass is null or has no name. Cannot rank up.");
        return;
      }
      (className = currentName);
    }
    function classMatch(i) {
      return ((i.Category === ItemCategory.Class) && (((itemId != null) ? (i.ID === itemId.Value) : i.Name.Equals(className, StringComparison.OrdinalIgnoreCase))));
    }
    let itemInv = ((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).find((i => ((i != null) && classMatch(i)))) ?? null);
    if ((itemInv == null)) {
      Core.Logger(((itemId != null) ? `Can't level up item ID ${itemId.Value} because you don't own it.` : `Can't level up "${className}" because you don't own it.`));
      return;
    }
    if ((Bot.Bank.Contains(itemInv.ID) && !Bot.Inventory.Contains(itemInv.ID))) {
      Core.Unbank(itemInv.ID);
      Core.Sleep();
      (itemInv = ((Bot.Inventory.Items || []).find((i => ((i != null) && classMatch(i)))) ?? null));
      if ((itemInv == null)) {
        Core.Logger("Failed to unbank class item.");
        return;
      }
    }
    if ((itemInv.Upgrade && !Bot.Player.IsMember())) {
      Core.Logger(`"${itemInv.Name}" requires membership to rank up.`);
      return;
    }
    if ((itemInv.Quantity >= 302500)) {
      Core.Logger(`"${itemInv.Name}" is already Rank 10`);
      return;
    }
    if ((((itemInv.Name === "Hobo Highlord") || (itemInv.Name === "No Class")) || (itemInv.Name === "Obsidian No Class"))) {
      Core.Logger(`"${itemInv.Name}" cannot be leveled past Rank 1`);
      return;
    }
    if (gearRestore) {
      this.GearStore();
    }
    Core.JumpWait();
    this.SmartEnhance(itemInv.Name);
    let classItem = ((Bot.Inventory.Items || []).find((i => ((i != null) && classMatch(i)))) ?? null);
    if ((classItem == null)) {
      Core.Logger("Class item not found in inventory after enhance.");
      return;
    }
    if ((classItem.EnhancementLevel <= 0)) {
      Core.Logger(`Can't level up "${classItem.Name}" because it's not enhanced.`);
      return;
    }
    if (!Bot.Inventory.IsEquipped(classItem.ID)) {
      Core.Equip(classItem.ID);
      Bot.Wait.ForTrue((() => Bot.Inventory.IsEquipped(classItem.ID)), 20);
    }
    this.Farm.ToggleBoost(BoostType.Class);
    this.Farm.IcestormArena(Bot.Player.Level(), true);
    Core.Jump("Enter");
    (Bot.Options.AggroMonsters = false);
    (classItem = ((Bot.Inventory.Items || []).find((i => ((i != null) && classMatch(i)))) ?? null));
    if ((classItem == null)) {
      Core.Logger("Class item missing after arena.");
      return;
    }
    Core.Logger(((classItem.Quantity >= 302500) ? `"${classItem.Name}" is now Rank 10` : `"${classItem.Name}" is somehow... not rank 10??`));
    this.Farm.ToggleBoost(BoostType.Class, false);
    if (gearRestore) {
      this.GearStore(true);
    }
  }
  GearStore(Restore = false, EnhAfter = false) {
    if (!Restore) {
      this.ReEquippedItems.Clear();
      let equippedItems = Array.from((Bot.Inventory.Items || []).filter((i => i.Equipped)) || []);
      for (const item of __iter(equippedItems)) {
        (this.ReEquippedItems.push(item.Name));
      }
      (this.ReEnhanceAfter = this.CurrentClassEnh());
      (this.ReWEnhanceAfter = this.CurrentWeaponSpecial());
      (this.ReCEnhanceAfter = ((equippedItems || []).some((i => (i.Category === ItemCategory.Cape))) ? this.CurrentCapeSpecial() : CapeSpecial.None));
      (this.ReHEnhanceAfter = ((equippedItems || []).some((i => (i.Category === ItemCategory.Helm))) ? this.CurrentHelmSpecial() : HelmSpecial.None));
      Core.Logger("GearStore: Saved current equipment state");
      Core.Logger(` - Items: ${(this.ReEquippedItems || []).join(", ")}`);
      Core.Logger(` - Class Enh: ${this.ReEnhanceAfter}`);
      if ((this.ReCEnhanceAfter !== CapeSpecial.None)) {
        Core.Logger(` - Cape Special: ${this.ReCEnhanceAfter}`);
      }
      if ((this.ReHEnhanceAfter !== HelmSpecial.None)) {
        Core.Logger(` - Helm Special: ${this.ReHEnhanceAfter}`);
      }
      if ((this.ReWEnhanceAfter !== WeaponSpecial.None)) {
        Core.Logger(` - Weapon Special: ${this.ReWEnhanceAfter}`);
      }
    } else {
      if ((this.ReEquippedItems.length > 0)) {
        Core.Logger("GearStore: Restoring saved equipment state");
        Core.Logger(` - Items: ${(this.ReEquippedItems || []).join(", ")}`);
        if (EnhAfter) {
          Core.Logger((((` - Enhancements → Class: ${this.ReEnhanceAfter}` + `${(((this.ReCEnhanceAfter !== CapeSpecial.None) ? `, Cape: ${this.ReCEnhanceAfter}` : ""))}`) + `${(((this.ReHEnhanceAfter !== HelmSpecial.None) ? `, Helm: ${this.ReHEnhanceAfter}` : ""))}`) + `${(((this.ReWEnhanceAfter !== WeaponSpecial.None) ? `, Weapon: ${this.ReWEnhanceAfter}` : ""))}`), false);
        }
        Core.JumpWait();
        Core.Equip(Array.from(this.ReEquippedItems || []));
        if (EnhAfter) {
          this.EnhanceEquipped(this.ReEnhanceAfter, this.ReCEnhanceAfter, this.ReHEnhanceAfter, this.ReWEnhanceAfter);
        }
      }
    }
  }
  isWeapon(Item) {
    return (Item.ItemGroup === "Weapon");
  }
  __ov__RaceGear_0(Monster) {
    Core.Logger("BestGear Disabled");
  }
  __ov__RaceGear_1(MonsterID) {
    Core.Logger("BestGear Disabled");
  }
  _RaceGear(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 1 && typeof __a[0] === "string") return this.__ov__RaceGear_0(...__a);
    if (__n >= 1 && __n <= 1 && typeof __a[0] === "number") return this.__ov__RaceGear_1(...__a);
    if (__n >= 1 && __n <= 1) return this.__ov__RaceGear_0(...__a);
    if (__n >= 1 && __n <= 1) return this.__ov__RaceGear_1(...__a);
    return this.__ov__RaceGear_0(...__a);
  }
  __ov_HasMinimalBoost_0(boostType, percentage) {
    return (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((x => (Core.GetBoostFloat(x, String(boostType)) >= ((((percentage / 100)) + 1)))));
  }
  __ov_HasMinimalBoost_1(boostType, percentage) {
    return (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((x => (Core.GetBoostFloat(x, String(boostType)) >= ((((percentage / 100)) + 1)))));
  }
  HasMinimalBoost(...__a) {
    const __n = __a.length;
    if (__n >= 2 && __n <= 2) return this.__ov_HasMinimalBoost_0(...__a);
    if (__n >= 2 && __n <= 2) return this.__ov_HasMinimalBoost_1(...__a);
    return this.__ov_HasMinimalBoost_0(...__a);
  }
  __ov_EnhanceEquipped_0(type, cSpecial = CapeSpecial.None, hSpecial = HelmSpecial.None, wSpecial = WeaponSpecial.None) {
    this.EnhanceEquipped(type, cSpecial, hSpecial, wSpecial, false);
  }
  __ov_EnhanceEquipped_1(type, cSpecial, hSpecial, wSpecial, bypassDisableAutoEnhance) {
    let _disableAutoEnhance = null;
    if (!bypassDisableAutoEnhance) {
      if ((Core.CBOBool("DisableAutoEnhance", null) && _disableAutoEnhance)) {
        return;
      }
    }
    let EquippedItems = Bot.Inventory.Items.FindAll((i => ((i.Equipped === true) && (this.EnhanceableCatagories || []).includes(i.Category))));
    try {
      this.AutoEnhance(EquippedItems, type, cSpecial, hSpecial, wSpecial);
    } catch (e) {
      this.AdvCrash(e);
    }
  }
  EnhanceEquipped(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 4) return this.__ov_EnhanceEquipped_0(...__a);
    if (__n >= 5 && __n <= 5) return this.__ov_EnhanceEquipped_1(...__a);
    return this.__ov_EnhanceEquipped_1(...__a);
  }
  __ov_EnhanceItem_0(item, type, cSpecial = CapeSpecial.None, hSpecial = HelmSpecial.None, wSpecial = WeaponSpecial.None, logging = false) {
    this.EnhanceItem(item, type, cSpecial, hSpecial, wSpecial, logging, false);
  }
  __ov_EnhanceItem_1(item, type, cSpecial, hSpecial, wSpecial, logging, bypassDisableAutoEnhance) {
    let _disableAutoEnhance = null;
    if ((!(item) || String(item).trim().length === 0)) {
      return;
    }
    if (!bypassDisableAutoEnhance) {
      if ((Core.CBOBool("DisableAutoEnhance", null) && _disableAutoEnhance)) {
        return;
      }
    }
    if (!Core.CheckInventory(item)) {
      Core.Logger(`Enhancement Failed: Could not find "${item}"`);
      return;
    }
    while ((!Bot.ShouldStop() && Bot.Player.InCombat())) {
      if (Bot.Player.HasTarget) {
        Bot.Combat.CancelTarget();
      }
      Core.JumpWait();
      Core.Sleep();
    }
    let SelectedItem = Bot.Inventory.Items.Find((i => ((String(String(i.Name || "").toLowerCase() || "").trim() === String(String(item || "").toLowerCase() || "").trim()) && (this.EnhanceableCatagories || []).includes(i.Category))));
    if ((SelectedItem == null)) {
      if ((Bot.Inventory.Items || []).some((i => (String(String(i.Name || "").toLowerCase() || "").trim() === String(String(item || "").toLowerCase() || "").trim())))) {
        Core.Logger(`Enhancement Failed: ${item} cannot be enhanced`);
      }
      return;
    }
    try {
      this.AutoEnhance([SelectedItem], type, cSpecial, hSpecial, wSpecial);
    } catch (e) {
      this.AdvCrash(e);
    }
  }
  __ov_EnhanceItem_2(items, type, cSpecial = CapeSpecial.None, hSpecial = HelmSpecial.None, wSpecial = WeaponSpecial.None) {
    this.EnhanceItem(items, type, cSpecial, hSpecial, wSpecial, false);
  }
  __ov_EnhanceItem_3(items, type, cSpecial, hSpecial, wSpecial, bypassDisableAutoEnhance) {
    let _disableAutoEnhance = null;
    if ((items.length === 0)) {
      return;
    }
    if (!bypassDisableAutoEnhance) {
      if ((Core.CBOBool("DisableAutoEnhance", null) && _disableAutoEnhance)) {
        return;
      }
    }
    let notFound = [];
    for (const item of __iter(items)) {
      if (!Core.CheckInventory(item)) {
        (notFound.push(item));
      }
    }
    if ((notFound.length > 0)) {
      if ((notFound.length === 1)) {
        Core.Logger(`Enhancement Failed: Could not find ${((notFound || [])[0] ?? null)}`);
      } else {
        Core.Logger(`Enhancement Failed: Could not find the following items: ${(notFound || []).join(", ")}`);
      }
      return;
    }
    (notFound = null);
    let SelectedItems = Bot.Inventory.Items.FindAll((i => ((items || []).includes(i.Name) && (this.EnhanceableCatagories || []).includes(i.Category))));
    if ((SelectedItems.length !== items.length)) {
      let unEnhanceable = [];
      for (const item of __iter(items)) {
        if (!(Bot.Inventory.Items || []).some((i => ((i.Name === item) && (this.EnhanceableCatagories || []).includes(i.Category))))) {
          (unEnhanceable.push(item));
        }
      }
      if ((unEnhanceable.length === 1)) {
        Core.Logger(`Enhancement Failed: Unenhanceable item found, ${((unEnhanceable || [])[0] ?? null)}`);
      } else {
        Core.Logger(`Enhancement Failed: The following items are unenhanceable, ${(unEnhanceable || []).join(", ")}`);
      }
      return;
    }
    try {
      this.AutoEnhance(SelectedItems, type, cSpecial, hSpecial, wSpecial);
    } catch (e) {
      this.AdvCrash(e);
    }
  }
  EnhanceItem(...__a) {
    const __n = __a.length;
    if (__n >= 2 && __n <= 5 && Array.isArray(__a[0])) return this.__ov_EnhanceItem_2(...__a);
    if (__n >= 6 && __n <= 6 && Array.isArray(__a[0])) return this.__ov_EnhanceItem_3(...__a);
    if (__n >= 2 && __n <= 6 && typeof __a[0] === "string") return this.__ov_EnhanceItem_0(...__a);
    if (__n >= 7 && __n <= 7 && typeof __a[0] === "string") return this.__ov_EnhanceItem_1(...__a);
    if (__n >= 2 && __n <= 5) return this.__ov_EnhanceItem_2(...__a);
    if (__n >= 6 && __n <= 6) return this.__ov_EnhanceItem_3(...__a);
    if (__n >= 2 && __n <= 6) return this.__ov_EnhanceItem_0(...__a);
    if (__n >= 7 && __n <= 7) return this.__ov_EnhanceItem_1(...__a);
    return this.__ov_EnhanceItem_1(...__a);
  }
  IsEnhancedWithBaseForge(item) {
    return ((item.EnhancementPatternID === 0) && (item.EnhancementLevel > 0));
  }
  AdvCrash(e, caller = null) {
    const __self = this;
    if (((e == null) || ((Bot.ShouldStop() && (e != null))))) {
      return;
    }
    function GetSeverity(ex) {
      return (((ex === NullReferenceException) || (ex === InvalidOperationException)) ? "\u2757 Major" : (((ex === ArgumentException) || (ex === FormatException)) ? "\u26A0\uFE0F Minor" : "\uD83D\uDD25 Critical"));
    }
    let severity = GetSeverity(e);
    let logs = Array.from((Ioc.Default.GetRequiredService().GetLogs(LogType.Script).Skip(Math.Max(0, (Ioc.Default.GetRequiredService().GetLogs(LogType.Script).length - 5))) || []).map(((l, i) => `${(i + 1)}. ${(((l.length > 80) ? string.Concat(l.AsSpan(0, 77), "\u2026") : l))}`)) || []);
    function GetExceptionDetails(ex, maxFrames = 5, maxInnerLines = 5, maxFrameLength = 80) {
      let st = __singleton("StackTrace");
      let frame = ((__c => __c == null ? null : ((__c || []).find((f => (f.GetFileLineNumber() > 0))) ?? null))(st.GetFrames()));
      let location = ((frame != null) ? `${((__c => __c == null ? null : String(__c || "").split("\\").LastOrDefault())(frame.GetFileName()))} @ line ${frame.GetFileLineNumber()} in ${(frame.GetMethod()?.Name)}` : (("No line info. Top stack frames:\n" + ((((__c => __c == null ? null : (__c.Take(maxFrames) || []).map((f => ((String(f).length > maxFrameLength) ? string.Concat(String(f).AsSpan(0, maxFrameLength), "\u2026") : String(f)))))(st.GetFrames())) ?? []) || []).join("\n")) + (((st.FrameCount > maxFrames) ? "\n\u2026" : ""))));
      let inner = "";
      if ((ex.InnerException != null)) {
        let innerLines = (((__c => __c == null ? null : String(__c || "").split("\n"))(ex.InnerException.StackTrace)) ?? []);
        (inner = ((`\n🔹 **Inner Exception** 🔹\nMessage: ${ex.InnerException.Message}\n` + ((innerLines.Take(maxInnerLines) || []).map((l => ((l.length > maxFrameLength) ? string.Concat(l.AsSpan(0, maxFrameLength), "\u2026") : l))) || []).join("\n")) + (((innerLines.length > maxInnerLines) ? "\n\u2026" : ""))));
      }
      return `🔥 **Outer Exception** 🔥\nSeverity: ${severity}\nMessage: ${ex.Message}\n📍 Location: ${location}${inner}`;
    }
    let crashDetails = GetExceptionDetails(e);
    let oneLineSummary = `📌 ${caller} Crash | ${severity} | Location: ${String(crashDetails || "").split("\n")[3]}`;
    let message = (((((((((((("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n" + `🛑 **${caller} Crash Report** 🛑\n`) + "\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n\n") + `${oneLineSummary}\n\n`) + `⚠️ Script will continue without \`${caller}\`.\n`) + `📸 Take a screenshot and post it to Discord.\n\n`) + "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 \uD83D\uDCDC Last 5 Logs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n") + (logs || []).join("\n")) + "\n") + "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 \uD83D\uDCBB Crash Details \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n") + crashDetails) + "\n") + "\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550");
    Bot.Handlers.RegisterOnce(1, (Bot => Bot.ShowMessageBox(message, `${caller} crashed`)));
  }
  CurrentClassEnh() {
    let patternId = ((Bot.Player.CurrentClass?.EnhancementPatternID) ?? 9);
    if (((patternId === 1) || (patternId === 23))) {
      (patternId = 9);
    }
    return (Enum.IsDefined("EnhancementType", patternId) ? patternId : EnhancementType.Lucky);
  }
  CurrentCapeSpecial() {
    let EquippedCape = Bot.Inventory.Items.Find((i => (i.Equipped && (i.Category === ItemCategory.Cape))));
    if ((EquippedCape == null)) {
      return CapeSpecial.None;
    }
    let patternId = EquippedCape.EnhancementPatternID;
    if (Enum.IsDefined("EnhancementType", patternId)) {
      return CapeSpecial.None;
    }
    return patternId;
  }
  CurrentHelmSpecial() {
    let EquippedHelm = Bot.Inventory.Items.Find((i => (i.Equipped && (i.Category === ItemCategory.Helm))));
    if ((EquippedHelm == null)) {
      return HelmSpecial.None;
    }
    let patternId = EquippedHelm.EnhancementPatternID;
    if (Enum.IsDefined("EnhancementType", patternId)) {
      return HelmSpecial.None;
    }
    return patternId;
  }
  CurrentWeaponSpecial() {
    let EquippedWeapon = Bot.Inventory.Items.Find((i => (i.Equipped && (this.WeaponCatagories || []).includes(i.Category))));
    if ((EquippedWeapon == null)) {
      return WeaponSpecial.None;
    }
    let patternId = EquippedWeapon.EnhancementPatternID;
    if (Enum.IsDefined("EnhancementType", patternId)) {
      return WeaponSpecial.None;
    }
    return patternId;
  }
  AlreadyHasRequestedEnhancement(item, type, cSpecial, hSpecial, wSpecial, logging = false) {
    if ((((item == null) || (item.EnhancementLevel <= 0)) || (item.EnhancementLevel !== Bot.Player.Level()))) {
      return false;
    }
    if ((item.Category === ItemCategory.Cape)) {
      if ((cSpecial !== CapeSpecial.None)) {
        return (cSpecial === item.EnhancementPatternID);
      }
      return (type === item.EnhancementPatternID);
    }
    if ((item.Category === ItemCategory.Helm)) {
      if ((hSpecial !== HelmSpecial.None)) {
        return (hSpecial === item.EnhancementPatternID);
      }
      return (type === item.EnhancementPatternID);
    }
    if ((item.ItemGroup === "Weapon")) {
      if ((wSpecial === WeaponSpecial.None)) {
        return (type === item.EnhancementPatternID);
      }
      return this.WeaponAlreadyHasRequestedEnhancement(item, type, wSpecial);
    }
    if ((item.Category === ItemCategory.Class)) {
      return (type === item.EnhancementPatternID);
    }
    return false;
  }
  WeaponAlreadyHasRequestedEnhancement(item, type, wSpecial) {
    if ((((item == null) || (item.ItemGroup !== "Weapon")) || (item.EnhancementLevel <= 0))) {
      return false;
    }
    let currentPattern = item.EnhancementPatternID;
    let currentProc = this.getProcID(item);
    if ((wSpecial === WeaponSpecial.None)) {
      return (currentPattern === type);
    }
    if (((wSpecial > 0) && (wSpecial <= 6))) {
      return ((currentPattern === type) && (currentProc === wSpecial));
    }
    if ((wSpecial === WeaponSpecial.Forge)) {
      return ((currentProc === 0) && (((currentPattern === type) || (currentPattern === 10))));
    }
    return (currentProc === wSpecial);
  }
  AutoEnhance(ItemList, type, cSpecial, hSpecial, wSpecial, logging = false) {
    const __self = this;
    if ((type === 0)) {
      return;
    }
    if ((ItemList.length === 0)) {
      Core.Logger("Enhancement Failed:\t\u0022ItemList\u0022 is empty");
      return;
    }
    let cape = null;
    if (((cSpecial !== CapeSpecial.None) && (ItemList || []).some((i => (i.Category === ItemCategory.Cape))))) {
      (cape = ItemList.Find((i => (i.Category === ItemCategory.Cape))));
      if ((cape != null)) {
        ItemList.Remove(cape);
      }
    }
    let helm = null;
    if (((hSpecial !== HelmSpecial.None) && (ItemList || []).some((i => (i.Category === ItemCategory.Helm))))) {
      (helm = ItemList.Find((i => (i.Category === ItemCategory.Helm))));
      if ((helm != null)) {
        ItemList.Remove(helm);
      }
    }
    let weapon = null;
    if ((((wSpecial !== WeaponSpecial.None) && (ItemList || []).some((i => (i.ItemGroup === "Weapon")))) && (((this.uAwe() || (wSpecial === WeaponSpecial.Forge)) || (wSpecial > 6))))) {
      (weapon = ItemList.Find((i => (i.ItemGroup === "Weapon"))));
      if ((weapon != null)) {
        ItemList.Remove(weapon);
      }
    }
    let skipCounter = 0;
    if ((ItemList.length > 0)) {
      let shopID = 0;
      switch (type) {
        case EnhancementType.Fighter:
          (shopID = ((Bot.Player.Level() >= 50) ? 768 : 141));
          break;
        case EnhancementType.Thief:
          (shopID = ((Bot.Player.Level() >= 50) ? 767 : 142));
          break;
        case EnhancementType.Hybrid:
          (shopID = ((Bot.Player.Level() >= 50) ? 766 : 143));
          break;
        case EnhancementType.Wizard:
          (shopID = ((Bot.Player.Level() >= 50) ? 765 : 144));
          break;
        case EnhancementType.Healer:
          (shopID = ((Bot.Player.Level() >= 50) ? 762 : 145));
          break;
        case EnhancementType.SpellBreaker:
          (shopID = ((Bot.Player.Level() >= 50) ? 764 : 146));
          break;
        case EnhancementType.Lucky:
          (shopID = ((Bot.Player.Level() >= 50) ? 763 : 147));
          break;
        default:
          Core.Logger(`Enhancement Failed:	Invalid EnhancementType given, received ${type} | ${type}`);
          return;
      }
      for (const item of __iter(ItemList)) {
        if (this.AlreadyHasRequestedEnhancement(item, type, cSpecial, hSpecial, wSpecial, logging)) {
          skipCounter++;
          continue;
        }
        _AutoEnhance(item, shopID, (Bot.Map?.Name), logging);
        Core.Sleep();
      }
    }
    if ((cape != null)) {
      let canEnhance = true;
      switch (cSpecial) {
        case CapeSpecial.Forge:
          if (!this.uForgeCape()) {
            Core.Logger("Enhancement Failed:\tYou did not unlock the Forge (Cape) Enhancement yet");
            (canEnhance = false);
          }
          break;
        case CapeSpecial.Absolution:
          if (!this.uAbsolution()) {
            Fail();
          }
          break;
        case CapeSpecial.Avarice:
          if (!this.uAvarice()) {
            Fail();
          }
          break;
        case CapeSpecial.Vainglory:
          if (!this.uVainglory()) {
            Fail();
          }
          break;
        case CapeSpecial.Penitence:
          if (!this.uPenitence()) {
            Fail();
          }
          break;
        case CapeSpecial.Lament:
          if (!this.uLament()) {
            Fail();
          }
          break;
        default:
          Core.Logger(`Enhancement Failed:	Invalid "CapeSpecial" given, received ${cSpecial} | ${cSpecial}`);
          return;
          function Fail() {
            Core.Logger(`Enhancement Failed:	You did not unlock the ${cSpecial} Enhancement yet`);
            (canEnhance = false);
          }
      }
      if (this.AlreadyHasRequestedEnhancement(cape, type, cSpecial, hSpecial, wSpecial, logging)) {
        skipCounter++;
      } else {
        if (canEnhance) {
          _AutoEnhance(cape, 2143, (((cSpecial > 0)) ? "forge" : null), logging);
        } else {
          skipCounter++;
        }
      }
    }
    if ((helm != null)) {
      let canEnhance = true;
      switch (hSpecial) {
        case HelmSpecial.Vim:
          if (!this.uVim()) {
            Fail();
          }
          break;
        case HelmSpecial.Examen:
          if (!this.uExamen()) {
            Fail();
          }
          break;
        case HelmSpecial.Forge:
          if (!this.uForgeHelm()) {
            Fail();
          }
          break;
        case HelmSpecial.Anima:
          if (!this.uAnima()) {
            Fail();
          }
          break;
        case HelmSpecial.Pneuma:
          if (!this.uPneuma()) {
            Fail();
          }
          break;
        case HelmSpecial.Hearty:
          if (!this.uHearty()) {
            Fail();
          }
          break;
        default:
          Core.Logger(`Enhancement Failed:	Invalid "HelmSpecial" given, received ${hSpecial} | ${hSpecial}`);
          return;
          function Fail() {
            Core.Logger(`Enhancement Failed:	You did not unlock the ${hSpecial} Enhancement yet`);
            (canEnhance = false);
          }
      }
      if (this.AlreadyHasRequestedEnhancement(helm, type, cSpecial, hSpecial, wSpecial, logging)) {
        skipCounter++;
      } else {
        if (canEnhance) {
          _AutoEnhance(helm, 2164, (((hSpecial > 0)) ? "forge" : null));
        } else {
          skipCounter++;
        }
      }
    }
    if ((weapon != null)) {
      let shopID = 0;
      let canEnhance = true;
      if (((wSpecial > 0) && (wSpecial <= 6))) {
        switch (type) {
          case EnhancementType.Fighter:
            (shopID = 635);
            break;
          case EnhancementType.Thief:
            (shopID = 637);
            break;
          case EnhancementType.Hybrid:
            (shopID = 633);
            break;
          case EnhancementType.Wizard:
          case EnhancementType.SpellBreaker:
            (shopID = 636);
            break;
          case EnhancementType.Healer:
            (shopID = 638);
            break;
          case EnhancementType.Lucky:
            (shopID = 639);
            break;
          default:
            Core.Logger(`Enhancement Failed:	Invalid "EnhancementType" given, received ${wSpecial} | ${wSpecial}`);
            return;
        }
      } else {
        switch (wSpecial) {
          case WeaponSpecial.Forge:
            if (!this.uForgeWeapon()) {
              Core.Logger("Enhancement Failed:\tYou did not unlock the Forge (Weapon) Enhancement yet");
              (canEnhance = false);
            }
            break;
          case WeaponSpecial.Lacerate:
            if (!this.uLacerate()) {
              Fail();
            }
            break;
          case WeaponSpecial.Smite:
            if (!this.uSmite()) {
              Fail();
            }
            break;
          case WeaponSpecial.Valiance:
            if (!this.uValiance()) {
              Fail();
            }
            break;
          case WeaponSpecial.Arcanas_Concerto:
            if (!this.uArcanasConcerto()) {
              Core.Logger("Enhancement Failed:\tYou did not unlock the Arcana\u0027s Concerto Enhancement yet");
              (canEnhance = false);
            }
            break;
          case WeaponSpecial.Elysium:
            if (!this.uElysium()) {
              Fail();
            }
            break;
          case WeaponSpecial.Acheron:
            if (!this.uAcheron()) {
              Fail();
            }
            break;
          case WeaponSpecial.Praxis:
            if (!this.uPraxis()) {
              Fail();
            }
            break;
          case WeaponSpecial.Dauntless:
            if (!this.uDauntless()) {
              Fail();
            }
            break;
          case WeaponSpecial.Ravenous:
            if (!this.uRavenous()) {
              Fail();
            }
            break;
          default:
            Core.Logger(`Enhancement Failed:	Invalid "WeaponSpecial" given, received ${wSpecial} | ${wSpecial}`);
            return;
            function Fail() {
              Core.Logger(`Enhancement Failed:	You did not unlock the ${wSpecial} Enhancement yet`);
              (canEnhance = false);
            }
        }
        (shopID = 2142);
      }
      if (this.AlreadyHasRequestedEnhancement(weapon, type, cSpecial, hSpecial, wSpecial, logging)) {
        skipCounter++;
      } else {
        if (canEnhance) {
          _AutoEnhance(weapon, shopID, ((((wSpecial === WeaponSpecial.Forge) || (wSpecial > 6))) ? "forge" : null), logging);
        } else {
          skipCounter++;
        }
      }
    }
    if ((skipCounter > 0)) {
      Core.Logger(`Enhancement Skipped:	${skipCounter} item${(((skipCounter > 1) ? "s" : null))}`);
    }
    function _AutoEnhance(item, shopID, map = null, logging = false) {
      let specialOnCape = ((item.Category === ItemCategory.Cape) && (cSpecial !== CapeSpecial.None));
      let specialOnHelm = ((item.Category === ItemCategory.Helm) && (hSpecial !== HelmSpecial.None));
      let specialOnWeapon = ((item.ItemGroup === "Weapon") && (String(wSpecial) !== "None"));
      let mapName = (map ?? ((Bot.Map?.Name) ?? "whitemap"));
      let shopItems = Core.GetShopItems(mapName, shopID);
      if ((!(shopItems || []).some((x => (x.Category === ItemCategory.Enhancement))) || (shopItems.length === 0))) {
        Core.Logger((`Enhancement Failed for ${item.Name}[${item.ID}], (EnhancementLevel: ${item.EnhancementLevel}, map: ${mapName}, shopID: ${shopID}):\n` + `Couldn't find enhancements in shop ${shopID}`));
        return;
      }
      if ((Bot.Player.Level() === item.EnhancementLevel)) {
        if (specialOnCape) {
          if ((cSpecial === item.EnhancementPatternID)) {
            skipCounter++;
            return;
          }
        } else {
          if (specialOnHelm) {
            if ((hSpecial === item.EnhancementPatternID)) {
              skipCounter++;
              return;
            }
          } else {
            if (specialOnWeapon) {
              if (((((((wSpecial > 0) && (wSpecial <= 6)) ? type : 10)) === item.EnhancementPatternID) && (wSpecial === __self.getProcID(item)))) {
                skipCounter++;
                return;
              }
            } else {
              if ((type === item.EnhancementPatternID)) {
                skipCounter++;
                return;
              }
            }
          }
        }
      }
      if (logging) {
        if (specialOnCape) {
          Core.Logger(`Searching Enhancement:	Forge/${String(String(cSpecial) || "").replaceAll("_", " ")} - "${item.Name}"`);
        } else {
          if (specialOnWeapon) {
            Core.Logger(`Searching Enhancement:	${((((wSpecial > 0) && (wSpecial <= 6)) ? type : "Forge"))}/${String(String(wSpecial) || "").replaceAll("_", " ")} - "${item.Name}"`);
          } else {
            Core.Logger(`Searching Enhancement:	${type} - "${item.Name}"`);
          }
        }
      }
      let availableEnh = [];
      for (const enh of __iter(shopItems)) {
        if ((((!Bot.Player.IsMember() && enh.Upgrade)) || ((enh.Level > Bot.Player.Level())))) {
          continue;
        }
        let enhName = String(String(String(enh.Name || "").replaceAll(" ", "") || "").replaceAll("\u0027", "") || "").toLowerCase();
        if ((specialOnCape && (enhName || []).includes(String(String(String(cSpecial) || "").replaceAll("_", "") || "").toLowerCase()))) {
          (availableEnh.push(enh));
        } else {
          if ((specialOnWeapon && (enhName || []).includes(String(String(String(wSpecial) || "").replaceAll("_", "") || "").toLowerCase()))) {
            (availableEnh.push(enh));
          } else {
            if ((specialOnHelm && (enhName || []).includes(String(String(String(hSpecial) || "").replaceAll("_", "") || "").toLowerCase()))) {
              (availableEnh.push(enh));
            } else {
              if (((item.Category === ItemCategory.Class) && (enhName || []).includes("armor"))) {
                (availableEnh.push(enh));
              } else {
                if (((item.Category === ItemCategory.Helm) && (enhName || []).includes("helm"))) {
                  (availableEnh.push(enh));
                } else {
                  if (((item.Category === ItemCategory.Cape) && (enhName || []).includes("cape"))) {
                    (availableEnh.push(enh));
                  } else {
                    if (((item.ItemGroup === "Weapon") && (enhName || []).includes("weapon"))) {
                      (availableEnh.push(enh));
                    }
                  }
                }
              }
            }
          }
        }
      }
      let bestEnhancement = null;
      if ((availableEnh.length === 0)) {
        if (logging) {
          Core.Logger(`Enhancement Failed:	"availableEnh" is empty`);
        }
        return;
      } else {
        if ((availableEnh.length === 1)) {
          (bestEnhancement = ((availableEnh || [])[0] ?? null));
        } else {
          let sortedList = Array.from(availableEnh.OrderByDescending((x => x.Level)).ThenByDescending((x => (x.Upgrade ? 1 : 0))) || []);
          (bestEnhancement = sortedList[0]);
        }
      }
      if ((bestEnhancement == null)) {
        if (logging) {
          Core.Logger(`Enhancement Failed:	Could not find the best enhancement for "${item.Name}"`);
        }
        return;
      }
      if ((((bestEnhancement.ID === __self.getEnhID(item)) && (item.EnhancementLevel > 0)) && (bestEnhancement.Level === item.EnhancementLevel))) {
        if (logging) {
          Core.Logger(`Enhancement Canceled:	Best enhancement is already applied for "${item.Name}"`);
        }
        return;
      }
      let roomId = ((Bot.Map?.RoomID) ?? 1);
      Bot.Send.Packet(`%xt%zm%enhanceItemShop%${roomId}%${item.ID}%${bestEnhancement.ID}%${shopID}%`);
      if (specialOnCape) {
        if (logging) {
          Core.Logger(`Enhancement Applied:	Forge/${String(String(cSpecial) || "").replaceAll("_", " ")} - "${item.Name}" (Lvl ${bestEnhancement.Level})`);
        }
      } else {
        if (specialOnWeapon) {
          if (logging) {
            Core.Logger(`Enhancement Applied:	${((((wSpecial > 0) && (wSpecial <= 6)) ? type : "Forge"))}/${String(String(wSpecial) || "").replaceAll("_", " ")} - "${item.Name}" (Lvl ${bestEnhancement.Level})`);
          }
        } else {
          if (logging) {
            Core.Logger(`Enhancement Applied:	${type} - "${item.Name}" (Lvl ${bestEnhancement.Level})`);
          }
        }
      }
      Core.Sleep();
    }
  }
  getProcID(item) {
    return ((item == null) ? 0 : Core.GetItemProperty(item, "ProcID"));
  }
  getEnhID(item) {
    return ((item == null) ? 0 : Core.GetItemProperty(item, "iEnh"));
  }
  uAwe() {
    return Core.isCompletedBefore(2937);
  }
  uForgeWeapon() {
    return Core.isCompletedBefore(8738);
  }
  uLacerate() {
    return Core.isCompletedBefore(8739);
  }
  uSmite() {
    return Core.isCompletedBefore(8740);
  }
  uValiance() {
    return Core.isCompletedBefore(8741);
  }
  uArcanasConcerto() {
    return Core.isCompletedBefore(8742);
  }
  uAbsolution() {
    return Core.isCompletedBefore(8743);
  }
  uVainglory() {
    return Core.isCompletedBefore(8744);
  }
  uAvarice() {
    return Core.isCompletedBefore(8745);
  }
  uForgeCape() {
    return Core.isCompletedBefore(8758);
  }
  uElysium() {
    return Core.isCompletedBefore(8821);
  }
  uAcheron() {
    return Core.isCompletedBefore(8820);
  }
  uPenitence() {
    return Core.isCompletedBefore(8822);
  }
  uLament() {
    return Core.isCompletedBefore(8823);
  }
  uVim() {
    return Core.isCompletedBefore(8824);
  }
  uExamen() {
    return Core.isCompletedBefore(8825);
  }
  uForgeHelm() {
    return Core.isCompletedBefore(8828);
  }
  uPneuma() {
    return Core.isCompletedBefore(8827);
  }
  uAnima() {
    return Core.isCompletedBefore(8826);
  }
  uDauntless() {
    return Core.isCompletedBefore(9172);
  }
  uPraxis() {
    return Core.isCompletedBefore(9171);
  }
  uRavenous() {
    return Core.isCompletedBefore(9560);
  }
  uHearty() {
    return (Core.isCompletedBefore(9466) && (this.Farm.FactionRank("Grimskull Trolling") >= 7));
  }
  __ov_SmartEnhance_0(className, ForceEnh = false) {
    this.SmartEnhance(className, ForceEnh, null);
  }
  __ov_SmartEnhance_1(className, ForceEnh, weaponOverride) {
    const __self = this;
    let _AutoEnhance = null;
    let EnhDisabled = false;
    if (Core.CBOBool("DisableAutoEnhance", null)) {
      (EnhDisabled = _AutoEnhance);
    }
    if ((!(className) || String(className).trim().length === 0)) {
      Core.Logger(`${className} is null`);
      return;
    }
    if ((EnhDisabled && !ForceEnh)) {
      Core.Logger("AutoEnh turned off in CBO, class/items will *not* be enhanced");
      return;
    }
    if (!Core.CheckInventory(className)) {
      Core.Logger(`SmartEnhance Failed: Class ${className} was not found in inventory`);
      return;
    }
    if (Bot.Player.InCombat()) {
      Core.JumpWait();
    }
    (className = String(String(className || "").toLowerCase() || "").trim());
    let SelectedClass = Bot.Inventory.Items.Find((i => ((String(String(i.Name || "").toLowerCase() || "").trim() === String(String(className || "").toLowerCase() || "").trim()) && (i.Category === ItemCategory.Class))));
    if ((SelectedClass == null)) {
      Core.Logger(`SmartEnhance Failed: Class ${className} was not found in inventory`);
      return;
    }
    (className = String(SelectedClass.Name || "").toLowerCase());
    let type = null;
    let cSpecial = CapeSpecial.None;
    let hSpecial = HelmSpecial.None;
    let wSpecial = WeaponSpecial.None;
    if (!ForgeEnhancementLibrary()) {
      AweEnhancementLibrary();
    }
    if ((type == null)) {
      Core.Logger(`SmartEnhance Failed: 'type' for ${className} is NULL`);
      return;
    }
    if ((SelectedClass.EnhancementLevel <= 0)) {
      this.EnhanceItem((SelectedClass.Name ?? className), type);
      if (ForceEnh) {
        return;
      }
    }
    Core.Equip((SelectedClass.Name ?? className));
    Bot.Wait.ForTrue((() => (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String(className || "").toLowerCase())), 40);
    if ((weaponOverride != null)) {
      (wSpecial = weaponOverride.Value);
    }
    this.EnhanceEquipped(type, cSpecial, hSpecial, wSpecial);
    function ForgeEnhancementLibrary() {
      switch (className) {
        case "alpha omega":
        case "alpha doommega":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Smite, HelmSpecial.Vim, CapeSpecial.Avarice) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Vim, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "arachnomancer":
          if ((((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Vim, CapeSpecial.None)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Vim, CapeSpecial.Penitence)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Vim, CapeSpecial.Absolution)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Penitence)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Absolution))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "archfiend":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Forge, CapeSpecial.None)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "archivist of time":
        case "archivist of temporis":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "archpaladin":
          if ((((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Penitence)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Forge, CapeSpecial.Penitence)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Forge, CapeSpecial.Penitence))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "artifact hunter":
        case "antique hunter":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Forge, CapeSpecial.None)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "berserker":
        case "beta berserker":
        case "brutal berserker":
        case "chaos avenger member preview":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.Penitence))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "cardclasher":
        case "cardclasher ace":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "chaos shaper":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Examen, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Mana_Vamp, HelmSpecial.Forge, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "chaos slayer":
        case "chaos slayer berserker":
        case "chaos slayer mystic":
        case "chaos slayer thief":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Forge, CapeSpecial.None)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Anima, CapeSpecial.Avarice))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "chrono chaorruptor":
        case "chronocorruptor":
        case "chronocorrupter":
          if (((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Forge, CapeSpecial.None)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "chrono commandant":
        case "chronocommander":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "chrono dataknight":
        case "chrono dragonknight":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Examen, CapeSpecial.Lament) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Spiral_Carve, HelmSpecial.Examen, CapeSpecial.None)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "chrono shadowhunter":
        case "chrono shadowslayer":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            if (((((((!__self.uLament() && !__self.uForgeCape()) && !__self.uRavenous()) && !__self.uArcanasConcerto()) && !__self.uForgeWeapon()) && !__self.uVim()) && !__self.uForgeHelm())) {
              /* [skipped: GotoDefaultStatement] */
            }
            (type = EnhancementType.Lucky);
            (cSpecial = (__self.uLament() ? CapeSpecial.Lament : (__self.uForgeCape() ? CapeSpecial.Forge : __self.CurrentCapeSpecial())));
            (wSpecial = (__self.uRavenous() ? WeaponSpecial.Ravenous : (__self.uArcanasConcerto() ? WeaponSpecial.Arcanas_Concerto : (__self.uForgeWeapon() ? WeaponSpecial.Forge : WeaponSpecial.Awe_Blast))));
            (hSpecial = (__self.uVim() ? HelmSpecial.Vim : (__self.uForgeHelm() ? HelmSpecial.Forge : __self.CurrentHelmSpecial())));
          }
          break;
        case "chronomancer":
        case "chronomancer prime":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "classic ninja":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Mana_Vamp, HelmSpecial.Forge, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "darkblood stormking":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "deathknight lord":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "dragonslayer":
        case "ks dragonslayer":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Forge, CapeSpecial.Forge))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "dragonslayer general":
        case "shadowflame dragonlord":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Forge, CapeSpecial.Vainglory))) {
            if ((((((!__self.uVainglory() && !__self.uForgeCape()) && !__self.uValiance()) && !__self.uSmite()) && !__self.uAnima()) && !__self.uForgeHelm())) {
              /* [skipped: GotoDefaultStatement] */
            }
            (type = EnhancementType.Lucky);
            (cSpecial = (__self.uVainglory() ? CapeSpecial.Vainglory : (__self.uForgeCape() ? CapeSpecial.Forge : __self.CurrentCapeSpecial())));
            (wSpecial = (__self.uValiance() ? WeaponSpecial.Valiance : (__self.uSmite() ? WeaponSpecial.Smite : WeaponSpecial.Mana_Vamp)));
            (hSpecial = (__self.uAnima() ? HelmSpecial.Anima : (__self.uForgeHelm() ? HelmSpecial.Forge : __self.CurrentHelmSpecial())));
          }
          break;
        case "legendary elemental warrior":
        case "mythic elemental warrior":
        case "ultra elemental warrior":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Mana_Vamp, HelmSpecial.None, CapeSpecial.Forge))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "empyrean chronomancer":
        case "eternal chronomancer":
        case "immortal chronomancer":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.None, CapeSpecial.Forge))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "eternal inversionist":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Forge, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "glacial berserker":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.None, CapeSpecial.Forge))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "glaceran warlord":
        case "dark glaceran warlord":
        case "savage glaceran warlord":
        case "glacial warlord":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "great thief":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "guardian":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "hollowborn vindicator":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Penitence) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Forge, CapeSpecial.Penitence)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Penitence))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "immortal dark caster":
        case "dark caster":
          if (((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Avarice) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Spiral_Carve, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "king\u0027s echo":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Healer, WeaponSpecial.Elysium, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Healer, WeaponSpecial.Mana_Vamp, HelmSpecial.Examen, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "legion doomknight":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, null, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "legion paladin":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "legion revenant (ioda)":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "legion swordmaster assassin":
        case "legion blademaster assassin":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "lich":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "lycan":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "master martial artist":
          if (((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Smite, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "mechajouster":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "mindbreaker":
        case "psionic mindbreaker":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Examen, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Pneuma, CapeSpecial.Avarice))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "naval commander":
        case "heroic naval commander":
        case "legendary naval commander":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "necrotic chronomancer":
        case "nechronomancer":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "ninja":
        case "ninja (rare)":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "northlands monk":
          if (!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Lament)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "paladin":
        case "silver paladin":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "phantom chronomancer":
        case "phantasm chronomancer":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Examen, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "scarlet sorceress":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Lament) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "shadowscythe general":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Forge, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "shadowstalker of time":
        case "shadowwalker of time":
        case "shadowweaver of time":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Smite, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "soul cleaver":
        case "dark harbinger":
        case "exalted harbinger":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "swordmaster":
        case "blademaster":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Smite, HelmSpecial.Vim, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "swordmaster assassin":
        case "blademaster assassin":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "timekeeper":
        case "timekiller":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "timeless chronomancer":
        case "overworld chronomancer":
        case "corrupted chronomancer":
        case "underworld chronomancer":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Penitence) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.None, CapeSpecial.Forge))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "timeless dark caster":
        case "mystical dark caster":
        case "arcane dark caster":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Spiral_Carve, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Spiral_Carve, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "ultra omniknight":
        case "dark ultra omninight":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.None, CapeSpecial.Forge))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "undead goat":
        case "unundead goat":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "verus doomknight":
          if ((((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "yami no ronin":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "undeadslayer":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "time emperor":
        case "chrysos time emperor":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "flame dragon warrior":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Avarice) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Avarice))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "dragonlord":
          if (!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "neo metal necro":
        case "grunge rocker":
        case "nu metal necro":
        case "shadow rocker":
        case "unchained rocker":
          if (!TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Forge, CapeSpecial.Lament)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "draconic chronomancer":
          if (!TryBuild(EnhancementType.Lucky, WeaponSpecial.Smite, HelmSpecial.None, CapeSpecial.Forge)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "alpha pirate":
        case "evolved leprechaun":
        case "leprechaun":
        case "pirate":
        case "undead leperchaun":
        case "unlucky leperchaun":
        case "ks alpha pirate":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "assassin":
        case "blood ancient":
        case "ninja warrior":
        case "not a mod":
        case "renegade":
        case "starlord":
        case "classic rogue":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "barber":
        case "beast warrior":
        case "classic doomknight":
        case "clawsuit":
        case "cryomancer mini pet coming soon":
        case "deathknight":
        case "doomknight":
        case "drakel warlord":
        case "glacial berserker test":
        case "hobo highlord":
        case "infinity hero":
        case "legion doomknight tester":
        case "legion revenant member test":
        case "no class":
        case "obsidian no class":
        case "pumpkin lord":
        case "skycharged grenadier":
        case "skyguard grenadier":
        case "star captain":
        case "void highlord tester":
        case "warlord":
        case "warrior":
        case "classic warrior":
        case "warrior (rare)":
        case "warriorscythe general":
        case "battle warrior":
        case "giftbox":
        case "hollowborn no-class":
        case "legion paladin member trial":
        case "simple class":
        case "umbra":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "classic dragonlord":
        case "evolved pumpkin lord":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "classic exalted soul cleaver":
        case "classic guardian":
        case "classic paladin":
        case "classic soul cleaver":
        case "doomknight overlord":
        case "evolved clawsuit":
        case "paladin highlord":
        case "paladinslayer":
        case "prismatic clawsuit":
        case "protosartorium":
        case "rustbucket":
        case "classic legion doomknight":
        case "paladin high lord":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "oracle":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Spiral_Carve, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "imperial chunin":
        case "chunin":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Mana_Vamp, HelmSpecial.Forge, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "lord of order":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.Forge, CapeSpecial.Penitence) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.Forge, CapeSpecial.Absolution))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "void highlord":
        case "debris highlord":
        case "void highlord (ioda)":
          if ((((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "rogue":
        case "classic alpha pirate":
        case "classic barber":
        case "rogue (rare)":
        case "shadow dragon shinobi":
        case "dragon shinobi":
        case "dragonsoul shinobi":
        case "classic pirate":
        case "thief of hours":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "shaman":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Avarice) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "master ranger":
        case "ranger":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Anima, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Health_Vamp, HelmSpecial.Vim, CapeSpecial.Avarice))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "evolved shaman":
          if (((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Spiral_Carve, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "martial artist":
          if (((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Smite, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "vampire lord":
        case "enchanted vampire lord":
        case "royal vampire lord":
        case "vampire":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Health_Vamp, HelmSpecial.None, CapeSpecial.None) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Avarice))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "doom metal necro":
        case "dark metal necro":
        case "heavy metal necro":
        case "heavy metal rockstar":
        case "shadow ripper":
        case "unchained rockstar":
          if (((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Penitence) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Penitence)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Penitence)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.None, CapeSpecial.Forge))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "chaos avenger":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Anima, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "beastmaster":
        case "chrono assassin":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "chaos slayer cleric":
        case "chaos champion prime":
        case "dark chaos berserker":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Elysium, HelmSpecial.Anima, CapeSpecial.Avarice) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Forge, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "classic defender":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Vim, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "dark legendary hero":
        case "legendary hero":
          if (((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Absolution)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Absolution))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "exalted soul cleaver":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "infinity titan":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.None, CapeSpecial.None) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Absolution)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.Absolution)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "sentinel":
          if ((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "quantum chronomancer":
        case "continuum chronomancer":
          if ((((!TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Smite, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Forge, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "abyssal angel":
        case "abyssal angel\u0027s shadow":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Lacerate, HelmSpecial.Examen, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Mana_Vamp, HelmSpecial.Forge, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "archmage":
          if ((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "bard":
        case "troubador of love":
          if ((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Absolution) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.Absolution))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "blaze binder":
        case "firelord summoner":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "cryomancer":
        case "dark cryomancer":
        case "sakura cryomancer":
          if ((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Smite, HelmSpecial.Pneuma, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "dark lord":
        case "darklord":
        case "darkside":
          if ((((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Avarice) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Health_Vamp, HelmSpecial.Pneuma, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "dragon knight":
        case "draco knight":
        case "drakkar knight":
          if ((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Lament) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "dragon of time":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Healer, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Avarice))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "frost spiritreaver":
          if (!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "infinite legion dark caster":
        case "infinite dark caster":
        case "evolved dark caster":
        case "legion evolved dark caster":
          if (((((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Avarice) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Smite, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Spiral_Carve, HelmSpecial.Pneuma, CapeSpecial.Avarice)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Spiral_Carve, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "interstellar knight":
        case "infinity knight":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, null, CapeSpecial.Forge))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "master of moglins":
        case "dark master of moglins":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Avarice) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Acheron, HelmSpecial.Pneuma, CapeSpecial.Penitence))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "scion of flames":
          if ((((((((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "kathool adept":
          if (!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Lament)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "sovereign of storms":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Dauntless, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "acolyte":
        case "defender":
        case "witch":
        case "battle bard":
        case "pvp test - bard":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Absolution) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.Absolution)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "blood sorceress":
        case "daimon":
        case "elemental dracomancer":
        case "grim necromancer":
        case "highseas commander":
        case "lightcaster test":
        case "lightmage":
        case "love caster":
        case "necromancer":
        case "pink romancer":
        case "pinkomancer":
        case "pyromancer":
        case "sorcerer":
        case "classic mage":
        case "mage":
        case "mage (rare)":
        case "troll spellsmith":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "legion revenant":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "arcana invoker":
          if (((((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Ravenous, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Forge, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, HelmSpecial.Examen, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "lightcaster":
          if ((((((((((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Ravenous, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Praxis, HelmSpecial.Forge, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Praxis, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, null, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Praxis, HelmSpecial.Pneuma, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, null, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Praxis, null, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Praxis, null, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "royal battlemage":
        case "battlemage":
        case "battlemage of love":
        case "dark battlemage":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Lament) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Lament)) && !TryBuild(EnhancementType.Lucky, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Lament))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "the collector":
        case "vindicator of they":
          if (((!TryBuild(EnhancementType.Wizard, WeaponSpecial.Valiance, HelmSpecial.Pneuma, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Elysium, HelmSpecial.Pneuma, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Wizard, WeaponSpecial.Awe_Blast, HelmSpecial.Pneuma, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "blood titan":
        case "frostblood titan":
          if (!TryBuild(EnhancementType.Fighter, WeaponSpecial.Valiance, HelmSpecial.Vim, CapeSpecial.None)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "frostval barbarian":
          if (((!TryBuild(EnhancementType.Fighter, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Fighter, WeaponSpecial.Praxis, HelmSpecial.Anima, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Fighter, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Absolution))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "paladin chronomancer":
        case "obsidian paladin chronomancer":
          if (((!TryBuild(EnhancementType.Fighter, WeaponSpecial.Lacerate, HelmSpecial.Vim, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Fighter, WeaponSpecial.Mana_Vamp, HelmSpecial.Hearty, CapeSpecial.Vainglory)) && !TryBuild(EnhancementType.Healer, WeaponSpecial.Valiance, HelmSpecial.None, CapeSpecial.None))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "stonecrusher":
          if (!TryBuild(EnhancementType.Fighter, WeaponSpecial.Valiance, HelmSpecial.Anima, CapeSpecial.Absolution)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "enforcer":
          if ((!TryBuild(EnhancementType.Fighter, WeaponSpecial.Dauntless, HelmSpecial.Anima, CapeSpecial.Vainglory) && !TryBuild(EnhancementType.Fighter, WeaponSpecial.Praxis, HelmSpecial.Vim, CapeSpecial.Vainglory))) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "horc evader":
          if (!TryBuild(EnhancementType.Thief, WeaponSpecial.Lacerate, HelmSpecial.Vim, CapeSpecial.Vainglory)) {
            /* [skipped: GotoDefaultStatement] */
          }
          break;
        case "healer":
        case "healer (rare)":
        case "hollowborn vindicator member preview":
        case "battle healer":
        case "pvp test - healer":
          (type = EnhancementType.Healer);
          (cSpecial = __self.CurrentCapeSpecial());
          (wSpecial = (__self.uValiance() ? WeaponSpecial.Valiance : WeaponSpecial.Awe_Blast));
          (hSpecial = __self.CurrentHelmSpecial());
          break;
        default:
          (type = EnhancementType.Lucky);
          return false;
      }
      return true;
      function TryBuild(buildType, weapon, helm, cape) {
        if (((!WeaponUnlocked(weapon) || (((helm != null) && !HelmUnlocked(helm.Value)))) || !CapeUnlocked(cape))) {
          return false;
        }
        (type = buildType);
        (wSpecial = weapon);
        (hSpecial = (helm ?? __self.CurrentHelmSpecial()));
        (cSpecial = cape);
        return true;
      }
      function WeaponUnlocked(special) {
        return ((special === WeaponSpecial.None) ? true : ((special === WeaponSpecial.Forge) ? __self.uForgeWeapon() : ((special === WeaponSpecial.Lacerate) ? __self.uLacerate() : ((special === WeaponSpecial.Smite) ? __self.uSmite() : ((special === WeaponSpecial.Valiance) ? __self.uValiance() : ((special === WeaponSpecial.Arcanas_Concerto) ? __self.uArcanasConcerto() : ((special === WeaponSpecial.Acheron) ? __self.uAcheron() : ((special === WeaponSpecial.Elysium) ? __self.uElysium() : ((special === WeaponSpecial.Praxis) ? __self.uPraxis() : ((special === WeaponSpecial.Dauntless) ? __self.uDauntless() : ((special === WeaponSpecial.Ravenous) ? __self.uRavenous() : __self.uAwe())))))))))));
      }
      function HelmUnlocked(special) {
        return ((special === HelmSpecial.None) ? true : ((special === HelmSpecial.Forge) ? __self.uForgeHelm() : ((special === HelmSpecial.Vim) ? __self.uVim() : ((special === HelmSpecial.Examen) ? __self.uExamen() : ((special === HelmSpecial.Anima) ? __self.uAnima() : ((special === HelmSpecial.Pneuma) ? __self.uPneuma() : ((special === HelmSpecial.Hearty) ? __self.uHearty() : false)))))));
      }
      function CapeUnlocked(special) {
        return ((special === CapeSpecial.None) ? true : ((special === CapeSpecial.Forge) ? __self.uForgeCape() : ((special === CapeSpecial.Absolution) ? __self.uAbsolution() : ((special === CapeSpecial.Avarice) ? __self.uAvarice() : ((special === CapeSpecial.Vainglory) ? __self.uVainglory() : ((special === CapeSpecial.Penitence) ? __self.uPenitence() : ((special === CapeSpecial.Lament) ? __self.uLament() : false)))))));
      }
    }
    function AweEnhancementLibrary() {
      switch (className) {
        case "abyssal angel":
        case "abyssal angel\u0027s shadow":
        case "assassin":
        case "beastmaster":
        case "brutal berserker":
        case "berserker":
        case "beta berserker":
        case "blood titan":
        case "frostblood titan":
        case "chaos avenger member preview":
        case "chaos champion prime":
        case "chaos slayer":
        case "chaos slayer berserker":
        case "chaos slayer cleric":
        case "chaos slayer mystic":
        case "chaos slayer thief":
        case "chrono chaorruptor":
        case "chrono commandant":
        case "chronocommander":
        case "chronocorrupter":
        case "classic alpha pirate":
        case "classic barber":
        case "classic doomknight":
        case "classic exalted soul cleaver":
        case "classic guardian":
        case "classic paladin":
        case "classic pirate":
        case "classic soul cleaver":
        case "corrupted chronomancer":
        case "dark chaos berserker":
        case "dark harbinger":
        case "doomknight":
        case "empyrean chronomancer":
        case "eternal chronomancer":
        case "evolved clawsuit":
        case "evolved leprechaun":
        case "exalted harbinger":
        case "exalted soul cleaver":
        case "glaceran warlord":
        case "dark glaceran warlord":
        case "savage glaceran warlord":
        case "glacial warlord":
        case "great thief":
        case "immortal chronomancer":
        case "infinity hero":
        case "infinity titan":
        case "leprechaun":
        case "lycan":
        case "mechajouster":
        case "necromancer":
        case "ninja warrior":
        case "not a mod":
        case "overworld chronomancer":
        case "pinkomancer":
        case "prismatic clawsuit":
        case "renegade":
        case "rogue":
        case "classic rogue":
        case "rogue (rare)":
        case "scarlet sorceress":
        case "shadowscythe general":
        case "skycharged grenadier":
        case "skyguard grenadier":
        case "sovereign of storms":
        case "soul cleaver":
        case "starlord":
        case "timeless chronomancer":
        case "undead leperchaun":
        case "undeadslayer":
        case "underworld chronomancer":
        case "unlucky leperchaun":
        case "kathool adept":
        case "dark legendary hero":
        case "dragonslayer general":
        case "heroic naval commander":
        case "legendary elemental warrior":
        case "mythic elemental warrior":
        case "legendary naval commander":
        case "naval commander":
        case "paladin":
        case "shadowflame dragonlord":
        case "silver paladin":
        case "ultra elemental warrior":
        case "yami no ronin":
        case "archpaladin":
        case "chronomancer":
        case "chronomancer prime":
        case "dark metal necro":
        case "deathknight lord":
        case "glacial berserker":
        case "heavy metal necro":
        case "heavy metal rockstar":
        case "legendary hero":
        case "shadow ripper":
        case "unchained rockstar":
        case "doom metal necro":
        case "martial artist":
        case "archivist of time":
        case "archivist of temporis":
        case "eternal inversionist":
        case "dragonslayer":
        case "sentinel":
        case "chrono shadowhunter":
        case "ninja":
        case "ninja (rare)":
        case "battlemage":
        case "battlemage of love":
        case "dark battlemage":
        case "lich":
        case "royal battlemage":
        case "legion paladin":
        case "psionic mindbreaker":
        case "legion doomknight":
        case "king\u0027s echo":
        case "mindbreaker":
        case "chronocorruptor":
        case "chrono shadowslayer":
        case "ks dragonslayer":
        case "time emperor":
        case "chrysos time emperor":
          (type = EnhancementType.Lucky);
          (wSpecial = WeaponSpecial.Spiral_Carve);
          break;
        case "blademaster":
        case "chunin":
        case "imperial chunin":
        case "swordmaster":
        case "alpha doommega":
        case "alpha omega":
        case "alpha pirate":
        case "beast warrior":
        case "blood ancient":
        case "chaos avenger":
        case "chaos shaper":
        case "classic defender":
        case "clawsuit":
        case "cryomancer mini pet coming soon":
        case "ultra omniknight":
        case "dark ultra omninight":
        case "doomknight overlord":
        case "drakel warlord":
        case "glacial berserker test":
        case "legion revenant member test":
        case "paladin high lord":
        case "paladinslayer":
        case "pirate":
        case "pumpkin lord":
        case "shadowstalker of time":
        case "shadowwalker of time":
        case "shadowweaver of time":
        case "thief of hours":
        case "void highlord tester":
        case "warlord":
        case "warrior":
        case "warrior (rare)":
        case "warriorscythe general":
        case "arachnomancer":
        case "undead goat":
        case "unundead goat":
        case "classic ninja":
        case "legion doomknight tester":
        case "classic warrior":
        case "battle warrior":
        case "paladin highlord":
        case "ks alpha pirate":
        case "legion paladin member trial":
        case "giftbox":
        case "umbra":
          (type = EnhancementType.Lucky);
          (wSpecial = WeaponSpecial.Mana_Vamp);
          break;
        case "artifact hunter":
        case "blademaster assassin":
        case "cardclasher":
        case "cardclasher ace":
        case "legion blademaster assassin":
        case "legion swordmaster assassin":
        case "swordmaster assassin":
        case "timekeeper":
        case "timekiller":
        case "debris highlord":
        case "void highlord":
        case "void highlord (ioda)":
        case "verus doomknight":
        case "dragonsoul shinobi":
        case "chrono assassin":
        case "dragon shinobi":
        case "dragonlord":
        case "evolved pumpkin lord":
        case "grunge rocker":
        case "guardian":
        case "hobo highlord":
        case "lord of order":
        case "draconic chronomancer":
        case "no class":
        case "nu metal necro":
        case "obsidian no class":
        case "protosartorium":
        case "shadow dragon shinobi":
        case "shadow rocker":
        case "star captain":
        case "unchained rocker":
        case "neo metal necro":
        case "master martial artist":
        case "antique hunter":
        case "arcana invoker":
        case "hollowborn no-class":
        case "simple class":
          (type = EnhancementType.Lucky);
          (wSpecial = WeaponSpecial.Awe_Blast);
          break;
        case "continuum chronomancer":
        case "master ranger":
        case "quantum chronomancer":
        case "ranger":
        case "nechronomancer":
        case "necrotic chronomancer":
        case "archfiend":
        case "barber":
        case "classic dragonlord":
        case "flame dragon warrior":
        case "rustbucket":
        case "vampire":
        case "vampire lord":
        case "enchanted vampire lord":
        case "royal vampire lord":
          (type = EnhancementType.Lucky);
          (wSpecial = WeaponSpecial.Health_Vamp);
          break;
        case "horc evader":
          (type = EnhancementType.Thief);
          (wSpecial = WeaponSpecial.Mana_Vamp);
          break;
        case "evolved dark caster":
        case "infinite dark caster":
        case "infinite legion dark caster":
        case "legion evolved dark caster":
        case "phantom chronomancer":
        case "hollowborn vindicator":
        case "phantasm chronomancer":
        case "arcane dark caster":
        case "dragon knight":
        case "master of moglins":
        case "dark master of moglins":
        case "mystical dark caster":
        case "northlands monk":
        case "timeless dark caster":
        case "chrono dataknight":
        case "chrono dragonknight":
        case "cryomancer":
        case "dark caster":
        case "dark cryomancer":
        case "darkside":
        case "defender":
        case "frost spiritreaver":
        case "immortal dark caster":
        case "legion revenant":
        case "legion revenant (ioda)":
        case "lightcaster":
        case "pink romancer":
        case "pyromancer":
        case "sakura cryomancer":
        case "troll spellsmith":
        case "classic legion doomknight":
        case "dark lord":
        case "darklord":
        case "draco knight":
        case "drakkar knight":
          (type = EnhancementType.Wizard);
          (wSpecial = WeaponSpecial.Spiral_Carve);
          break;
        case "blaze binder":
        case "firelord summoner":
        case "darkblood stormking":
        case "oracle":
        case "shaman":
          (type = EnhancementType.Wizard);
          (wSpecial = WeaponSpecial.Mana_Vamp);
          break;
        case "archmage":
        case "bard":
        case "troubador of love":
        case "acolyte":
        case "blood sorceress":
        case "grim necromancer":
        case "highseas commander":
        case "infinity knight":
        case "interstellar knight":
        case "witch":
        case "scion of flames":
        case "battle bard":
        case "pvp test - bard":
          (type = EnhancementType.Wizard);
          (wSpecial = WeaponSpecial.Awe_Blast);
          break;
        case "daimon":
        case "evolved shaman":
        case "lightmage":
        case "vindicator of they":
        case "elemental dracomancer":
        case "lightcaster test":
        case "love caster":
        case "mage":
        case "classic mage":
        case "mage (rare)":
        case "sorcerer":
        case "the collector":
          (type = EnhancementType.Wizard);
          (wSpecial = WeaponSpecial.Health_Vamp);
          break;
        case "enforcer":
          (type = EnhancementType.Fighter);
          (wSpecial = WeaponSpecial.Spiral_Carve);
          break;
        case "obsidian paladin chronomancer":
        case "paladin chronomancer":
          (type = EnhancementType.Fighter);
          (wSpecial = WeaponSpecial.Mana_Vamp);
          break;
        case "stonecrusher":
        case "deathknight":
        case "frostval barbarian":
          (type = EnhancementType.Fighter);
          (wSpecial = WeaponSpecial.Awe_Blast);
          break;
        case "hollowborn vindicator member preview":
        case "dragon of time":
        case "healer":
        case "healer (rare)":
        case "battle healer":
        case "pvp test - healer":
          (type = EnhancementType.Healer);
          (wSpecial = WeaponSpecial.Awe_Blast);
          break;
        default:
          Core.Logger(`SmartEnhance Failed: "${className}" is not found in the Smart Enhance Library, please report to @tato2`, true);
          return;
      }
    }
  }
  SmartEnhance(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 2 && typeof __a[0] === "string") return this.__ov_SmartEnhance_0(...__a);
    if (__n >= 3 && __n <= 3 && typeof __a[0] === "string") return this.__ov_SmartEnhance_1(...__a);
    if (__n >= 1 && __n <= 2) return this.__ov_SmartEnhance_0(...__a);
    if (__n >= 3 && __n <= 3) return this.__ov_SmartEnhance_1(...__a);
    return this.__ov_SmartEnhance_1(...__a);
  }
};
CoreAdvanced.IsEnhancedWithBaseForge = (...__a) => __singleton("CoreAdvanced").IsEnhancedWithBaseForge(...__a);

var SpecialIdMapper = globalThis.SpecialIdMapper = class SpecialIdMapper {
  constructor() {
  }
  WeaponFromId(id) {
    switch (id) {
      case 0:
        return WeaponSpecial.Forge;
      case 1:
        return WeaponSpecial.None;
      case 2:
        return WeaponSpecial.Spiral_Carve;
      case 3:
        return WeaponSpecial.Awe_Blast;
      case 4:
        return WeaponSpecial.Health_Vamp;
      case 5:
        return WeaponSpecial.Mana_Vamp;
      case 6:
        return WeaponSpecial.Powerword_Die;
      case 7:
        return WeaponSpecial.Lacerate;
      case 8:
        return WeaponSpecial.Smite;
      case 9:
        return WeaponSpecial.Valiance;
      case 10:
        return WeaponSpecial.Arcanas_Concerto;
      case 11:
        return WeaponSpecial.Acheron;
      case 12:
        return WeaponSpecial.Elysium;
      case 13:
        return WeaponSpecial.Praxis;
      case 14:
        return WeaponSpecial.Dauntless;
      case 15:
        return WeaponSpecial.Ravenous;
      default:
        return WeaponSpecial.None;
    }
  }
  HelmFromId(id) {
    switch (id) {
      case 0:
        return HelmSpecial.None;
      case 10:
        return HelmSpecial.Forge;
      case 25:
        return HelmSpecial.Vim;
      case 26:
        return HelmSpecial.Examen;
      case 27:
        return HelmSpecial.Pneuma;
      case 28:
        return HelmSpecial.Anima;
      case 32:
        return HelmSpecial.Hearty;
      default:
        return HelmSpecial.None;
    }
  }
};
SpecialIdMapper.WeaponFromId = (...__a) => __singleton("SpecialIdMapper").WeaponFromId(...__a);
SpecialIdMapper.HelmFromId = (...__a) => __singleton("SpecialIdMapper").HelmFromId(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreAdvanced();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
