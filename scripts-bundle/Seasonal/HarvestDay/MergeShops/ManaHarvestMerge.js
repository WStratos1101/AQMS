// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/ManaHarvestMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var ManaHarvestMerge = globalThis.ManaHarvestMerge = class ManaHarvestMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get CHD() { return __singleton("CoreHarvestDay"); }
  set CHD(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Emergency Rations", "Glossly Chestnut Waves", "Glossy Chestnut Locks"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CHD.ManaHarvest();
    this.Adv.StartBuyAllMerge("manaharvest", 2503, findIngredients, buyOnlyThis, buyMode);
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
        case "Emergency Rations":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(9975, ["manaharvest", __self.CHD.UMManaHarvest[1], ClassType.Farm], ["manaharvest", __self.CHD.UMManaHarvest[7], ClassType.Solo], ["manaharvest", __self.CHD.UMManaHarvest[4], ClassType.Farm]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Glossly Chestnut Waves":
        case "Glossy Chestnut Locks":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("manaharvest", __self.CHD.UMManaHarvest[7], req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ManaHarvestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
