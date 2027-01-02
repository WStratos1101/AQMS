// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BackToSchool/ExtraCreditMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ExtraCreditMerge = globalThis.ExtraCreditMerge = class ExtraCreditMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Golden Apple", "Silver Ruler", "Plastic Toy", "Bronze Plaque", "Guava Sip", "Purple Paddlepop", "DogEar\u0027s Snack Serum", "Raw Cookie Dough Blade", "Crystallis Trainer Hair", "Crystallis Trainer Locks"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("extracredit")) {
      return;
    }
    this.Adv.StartBuyAllMerge("extracredit", 2158, findIngredients, buyOnlyThis, buyMode);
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
        case "Golden Apple":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8793);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("extracredit", "Dogear", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Silver Ruler":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8790);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("extracredit", "Supply Locker", "Bookbag", false);
            Core.HuntMonster("extracredit", "Supply Locker", "Pencil", 3, false);
            Core.HuntMonster("extracredit", "Supply Locker", "Notebook", 3, false);
            Core.HuntMonster("extracredit", "Grade A Bully", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Plastic Toy":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8791);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("extracredit", "Grade A Bully", "Bully Defeated", 5, false);
            Core.HuntMonster("extracredit", "Meanest Girl", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bronze Plaque":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8792);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("extracredit", "Videogame Console", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Guava Sip":
        case "Purple Paddlepop":
        case "Crystallis Trainer Locks":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("extracredit", "Meanest Girl", req.Name, quant, false, false);
          break;
        case "DogEar\u0027s Snack Serum":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("extracredit", "Dogear", req.Name, quant, false, false);
          break;
        case "Raw Cookie Dough Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.GetMapItem(11646, quant, "oaklore");
          break;
        case "Crystallis Trainer Hair":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("extracredit", "Grade A Bully", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ExtraCreditMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
