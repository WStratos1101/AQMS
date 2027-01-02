// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/MergeShops/ShadowrealmMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/AgeofRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Other/MergeShops/YulgarsUndineMerge.js");
if (typeof Include === "function") Include("Hollowborn/MergeShops/DawnFortressMerge.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");

var ShadowrealmMerge = globalThis.ShadowrealmMerge = class ShadowrealmMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get YUM() { return __singleton("YulgarsUndineMerge"); }
  set YUM(_v) {}
  get DFM() { return __singleton("DawnFortressMerge"); }
  set DFM(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Hollow Soul", "Bone Dust", "Death\u0027s Oversight", "Death\u0027s Scythe", "Unmoulded Fiend Essence", "Poisonous Rogue", "Nightshade Thorn Assasasin", "Elven Assassin\u0027s Locks", "Elven Assassin\u0027s Locks \u002B Scarf", "Elven Assassin\u0027s Hair", "Elven Assassin\u0027s Scarf", "Poisonous Thorn Wreath", "Nightshade Assassin Guardian", "Reversed Blade of Thorns", "Reversed Daggers of Thorns", "Envenomed Whip of Agony", "Envenomed Gauntlet", "Gold Voucher 25k", "Dawn Vindicator Archer", "Vindicator Archer\u0027s Hat \u002B Locks", "Gilded Scout\u0027s Quiver", "Bright Bow of the Dawn", "Vindicator Scout\u0027s Bow", "Dawn Vindicator General", "Vindicator General\u0027s Hood", "Vindicator General\u0027s Hood \u002B Locks", "Blessed Rune of Vindication", "Blessed Shield of Vindication", "Blessed Hammer of the Dawn", "Blessed Hammers of the Dawn", "Battlegear of Vindication"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("shadowrealm", 1889, findIngredients, buyOnlyThis, buyMode);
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
        case "Hollow Soul":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAcceptmultiple([7553, 7555]);
            Core.KillMonster("shadowrealm", "r2", "Left", "Gargrowl", "Darkseed", 8, false);
            Core.KillMonster("shadowrealm", "r2", "Left", "Shadow Guardian", "Shadow Medallion", 5, false);
            Core.EnsureComplete(7553);
            Core.EnsureComplete(7555);
          }
          Core.JumpWait();
          break;
        case "Bone Dust":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Farm.BattleUnderB(req.Name, quant);
          }
          break;
        case "Death\u0027s Oversight":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("shadowattack", "Boss", "Left", "Death", req.Name, quant, false);
          }
          break;
        case "Death\u0027s Scythe":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("shadowattack", "Death", req.Name, false);
          break;
        case "Unmoulded Fiend Essence":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence", quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Elven Assassin\u0027s Locks \u002B Scarf":
        case "Elven Assassin\u0027s Locks":
        case "Elven Assassin\u0027s Hair":
        case "Elven Assassin\u0027s Scarf":
        case "Poisonous Thorn Wreath":
        case "Nightshade Assassin Guardian":
        case "Reversed Blade of Thorns":
        case "Reversed Daggers of Thorns":
        case "Envenomed Whip of Agony":
        case "Envenomed Gauntlet":
        case "Poisonous Rogue":
        case "Nightshade Thorn Assasasin":
          __self.YUM.BuyAllMerge(req.Name);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Gold Voucher 25k":
          __self.Farm.Voucher(req.Name, req.Quantity);
          break;
        case "Vindicator Archer\u0027s Hat \u002B Locks":
        case "Dawn Vindicator Archer":
        case "Dawn Vindicator General":
        case "Bright Bow of the Dawn":
        case "Vindicator General\u0027s Hood":
        case "Vindicator General\u0027s Hood \u002B Locks":
        case "Blessed Shield of Vindication":
        case "Blessed Hammers of the Dawn":
        case "Blessed Hammer of the Dawn":
        case "Vindicator Archer\u0027s Hat":
          __self.DFM.BuyAllMerge(req.Name);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Gilded Scout\u0027s Quiver":
        case "Vindicator Scout\u0027s Bow":
          Core.HuntMonster("neofortress", "Vindicator Recruit", req.Name, false);
          break;
        case "Blessed Rune of Vindication":
        case "Battlegear of Vindication":
          Core.HuntMonster("neofortress", "Vindicator General", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowrealmMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
