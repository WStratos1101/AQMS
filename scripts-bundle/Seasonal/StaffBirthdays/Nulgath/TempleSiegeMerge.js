// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/Nulgath/TempleSiegeMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");

var TempleSiegeMerge = globalThis.TempleSiegeMerge = class TempleSiegeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get DB() { return __singleton("DragonBladeofNulgath"); }
  set DB(_v) {}
  get TS() { return __singleton("TempleSiege"); }
  set TS(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Beetle General Pet", "Gem of Nulgath", "Shadow Extract", "Unidentified 13", "Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Blood Gem of the Archfiend", "Warden of Light", "Conqueror of Shadow", "Crimson Plate of Nulgath", "Behemoth Blade of Light", "Behemoth Blade of Shadow", "DragonFire of Nulgath", "Light Warden Helm", "Shadow Conqueror Helm", "Crimson Face Plate of Nulgath"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("templesiege")) {
      return;
    }
    this.TS.CompleteTempleSiege();
    this.Adv.StartBuyAllMerge("templesiege", 2227, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Gem of Nulgath":
          __self.Nation.FarmGemofNulgath(quant);
          break;
        case "Shadow Extract":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9068);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("templesiege", "Doomed Oblivion", "Oblivion\u0027s Gem", false);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("templesiege", "Doomed Beast", "Dark Remnants", 7, false);
            Core.HuntMonster("templesiege", "Overdriven Paladin", "Paladin Armament", 7, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Unidentified 13":
          __self.Nation.FarmUni13(quant);
          break;
        case "Tainted Gem":
          __self.Nation.FarmTaintedGem(quant);
          break;
        case "Dark Crystal Shard":
          __self.Nation.FarmDarkCrystalShard(quant);
          break;
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
        case "Blood Gem of the Archfiend":
          __self.Nation.FarmBloodGem(quant);
          break;
        case "Warden of Light":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.BludrutBrawlBoss(500);
          Core.BuyItem("battleon", 222, req.Name);
          break;
        case "Conqueror of Shadow":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.BludrutBrawlBoss(350);
          Core.BuyItem("battleon", 222, req.Name);
          break;
        case "Crimson Plate of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.EnsureAccept(765);
          __self.Nation.FarmTotemofNulgath(3);
          Core.HuntMonster("underworld", "Skull Warrior", "Skull Warrior Rune");
          Core.EnsureComplete(765, 4695);
          break;
        case "Behemoth Blade of Light":
          __self.DB.BehemothBladeof("Light");
          break;
        case "Behemoth Blade of Shadow":
          __self.DB.BehemothBladeof("Shadow");
          break;
        case "DragonFire of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.EnsureAccept(765);
          __self.Nation.FarmTotemofNulgath(3);
          Core.HuntMonster("underworld", "Skull Warrior", "Skull Warrior Rune");
          Core.EnsureComplete(765, 1316);
          break;
        case "Light Warden Helm":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.BludrutBrawlBoss(150);
          Core.BuyItem("battleon", 222, req.Name);
          break;
        case "Shadow Conqueror Helm":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.BludrutBrawlBoss(100);
          Core.BuyItem("battleon", 222, req.Name);
          break;
        case "Crimson Face Plate of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.EnsureAccept(765);
          __self.Nation.FarmTotemofNulgath(3);
          Core.HuntMonster("underworld", "Skull Warrior", "Skull Warrior Rune");
          Core.EnsureComplete(765, 4961);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TempleSiegeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
