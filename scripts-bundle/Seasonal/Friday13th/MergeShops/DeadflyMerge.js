// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/MergeShops/DeadflyMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/Story/CoreFriday13th.js");

var DeadflyMerge = globalThis.DeadflyMerge = class DeadflyMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get F13() { return __singleton("CoreFriday13th"); }
  set F13(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Ragged Cloth Scrap", "Deadfly\u0027s Armor", "Deadfly Morph", "Rotfinger\u0027s Bow", "Rotfinger\u0027s ArmBlades", "Rotfinger\u0027s Scythe", "Rotfinger\u0027s Staff "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.F13.Deadfly();
    this.Adv.StartBuyAllMerge("deadfly", 2037, findIngredients, buyOnlyThis, buyMode);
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
        case "Ragged Cloth Scrap":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8212);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("RotFinger", "Rotfinger", "Rotfinger Parts", 3);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Deadfly\u0027s Armor":
        case "Deadfly Morph":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DeadFly", "Deadfly", req.Name, false);
          break;
        case "Rotfinger\u0027s Bow":
        case "Rotfinger\u0027s ArmBlades":
        case "Rotfinger\u0027s Scythe":
        case "Rotfinger\u0027s Staff":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("RotFinger", "Rotfinger", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeadflyMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
