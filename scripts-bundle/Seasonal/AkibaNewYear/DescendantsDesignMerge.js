// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/DescendantsDesignMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/YokaiHunt.js");

var DescendantsDesignMerge = globalThis.DescendantsDesignMerge = class DescendantsDesignMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get YH() { return __singleton("YokaiHunt"); }
  set YH(_v) {}
  ScriptMain(Bot) {
    this.YH.DoAll();
    (Core.BankingBlackList.push(...(["Lunar Fragment", "Etokoun Residue", "Baoyu\u0027s Red Envelope", "Baoyu\u0027s Flaming Envelope", "Baoyu\u0027s Rainbow Envelope"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("yokaihunt", 2233, findIngredients, buyOnlyThis, buyMode);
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
        case "Lunar Fragment":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9094);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("guardiantree", "Blossoming Treeant", "Fresh Blossoms", 8, false);
            Core.HuntMonster("guardiantree", "Seed Spitter", "Fresh Seeds", 8, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Etokoun Residue":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(9097);
            Core.KillMonster("yokaihunt", "r6a", "Left", "*", "Etokoun Wrangled", false);
            Core.EnsureComplete(9097);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Baoyu\u0027s Red Envelope":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9572);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("shipwreck", "Gilded Merdraconian", "Merdraconian Coins", 15, false);
            Core.HuntMonster("shipwreck", "Lobthulhu", "Lobthulu\u0027s Gold Bar", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Baoyu\u0027s Flaming Envelope":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9574);
          Core.HuntMonster("ashfallcamp", "Smoldur", req.Name, req.Quantity, req.Temp);
          Core.CancelRegisteredQuests();
          break;
        case "Baoyu\u0027s Rainbow Envelope":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9575);
          Core.HuntMonster("yokaihunt", "Mutou Hong", req.Name, req.Quantity, req.Temp);
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DescendantsDesignMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
