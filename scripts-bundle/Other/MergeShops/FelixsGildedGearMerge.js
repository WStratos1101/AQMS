// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FelixsGildedGearMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var FelixsGildedGearMerge = globalThis.FelixsGildedGearMerge = class FelixsGildedGearMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Salvaged Skye Armament", "Liquid Gold Solution"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("castleeblana", 2446, findIngredients, buyOnlyThis, buyMode);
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
        case "Salvaged Skye Armament":
          Core.FarmingLogger(req.Name, quant);
          Core.KillMonster("castleeblana", "r2", "Left", "Skye Warrior", req.Name, quant, req.Temp, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Liquid Gold Solution":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(9742);
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("castleeblana", "r6", "Left", "*", "Gorta\u0027s Soul", 12, false);
            Core.KillMonster("castleeblana", "r5", "Left", "*", "Raven\u0027s Bauble", 12, false);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("castleeblana", "r10", "Left", "Warden Indradeep", "Rainfall Inscription", false);
            Core.EnsureComplete(9742);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FelixsGildedGearMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
