// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/CandiedCostumesMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var CandiedCostumesMerge = globalThis.CandiedCostumesMerge = class CandiedCostumesMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get CMoging() { return __singleton("CoreMogloween"); }
  set CMoging(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["MarshMeowllows", "Horehound Bits", "Kitty Cordials", "Gummy Brains", "Gold Voucher 25k", "Tactical Agent Alpha", "Tactical Agent Bravo", "Tactical Agent Bravo Beard", "Tactical Agent Bravo Locks", "Tactical Alpha Rifle", "Tactical Alpha Rifles", "Backup Ol Reliable Zombie Buster"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("mogloween")) {
      return;
    }
    this.CMoging.Chromafection();
    this.Adv.StartBuyAllMerge("candyshop", 1761, findIngredients, buyOnlyThis, buyMode);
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
        case "MarshMeowllows":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7120);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("twigsarcade", "Clucky Moo", "Chocolate Candy", 10);
            Core.KillMonster("pie", "r5", "Left", "Gourdo", "Pumpkin Caramel", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Horehound Bits":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7121);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("twigsarcade", "Baby", "Gummy Babies", 10);
            Core.HuntMonster("pie", "Myst Imp", "Licked Lollies", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Kitty Cordials":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7122);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("twigsarcade", "Ectoplasm", "GOO-dies", 6);
            Core.HuntMonster("chromafection", "Free Samples", "Sour Stickies", 6);
            Core.HuntMonster("candyshop", "Sugarrush Ghoul", "Fuzzy Fizzies", 6);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Candied Jalapeno":
        case "Spicy Sample":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("candyshop", "Sugarrush Ghoul", req.Name, false);
          break;
        case "Gold Voucher 25k":
          __self.Farm.Voucher(req.Name, req.Quantity);
          break;
        case "Tactical Agent Alpha":
        case "Tactical Agent Bravo":
        case "Tactical Agent Bravo Beard":
        case "Tactical Agent Bravo Locks":
        case "Tactical Alpha Rifle":
        case "Tactical Alpha Rifles":
        case "Backup Ol Reliable Zombie Buster":
        case "Gummy Brains":
          Core.HuntMonster("mogloweengrave", "Zombie Terror", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CandiedCostumesMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
