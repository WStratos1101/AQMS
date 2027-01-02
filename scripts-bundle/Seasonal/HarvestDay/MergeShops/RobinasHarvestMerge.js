// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/RobinasHarvestMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var RobinasHarvestMerge = globalThis.RobinasHarvestMerge = class RobinasHarvestMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Blight Bone", "Turdraken Carver", "Harvest Rifle", "Turdraken Carvers", "Vintage Shotgun", "Cranberry Shoulder Imp"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CHD.BlightHarvest();
    this.Adv.StartBuyAllMerge("blightharvest", 2366, findIngredients, buyOnlyThis, buyMode);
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
        case "Blight Bone":
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.Name);
          Core.RegisterQuests(9482);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("blightharvest", "r5", "Left", "Tantalocust", "Mealy Bug Legs", 6);
            Core.KillMonster("blightharvest", "r7", "Left", "Fear Gorta", "Hunger Grass", 6);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("blightharvest", "r10", "Left", "Famine", "Famine\u0027s Spice Flakes");
            Core.Logger("This item is not setup yet");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Turdraken Carver":
        case "Harvest Rifle":
        case "Turdraken Carvers":
        case "Vintage Shotgun":
        case "Cranberry Shoulder Imp":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.KillMonster("blightharvest", "r5", "Left", "*", req.Name, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RobinasHarvestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
