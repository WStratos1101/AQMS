// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/DagesBirthdayMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DagesBirthdayMerge = globalThis.DagesBirthdayMerge = class DagesBirthdayMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Shard of Armor", "Helm Piece", "Leg Pieces", "Arm Pieces", "Weapon Shard", "Cape Piece", "Death\u0027s Scythe"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("undervoid")) {
      return;
    }
    this.Adv.StartBuyAllMerge("undervoid", 839, findIngredients, buyOnlyThis, buyMode);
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
        case "Shard of Armor":
        case "Helm Piece":
        case "Leg Pieces":
        case "Arm Pieces":
          if (Core.isCompletedBefore(793)) {
            Core.FarmingLogger(req.Name, quant);
            Core.EquipClass(ClassType.Farm);
            Core.RegisterQuests(3408);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.KillMonster("underworld", "r8", "Left", "*", "Dread Head", 20, false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          } else {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("undervoid", "Conquest", req.Name, quant, false);
          }
          break;
        case "Weapon Shard":
        case "Cape Piece":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("undervoid", "Conquest", req.Name, quant, false);
          break;
        case "Death\u0027s Scythe":
          Core.Logger("This Merge Items Reuires the 300ac version of \u0060Death\u0027s Scythe\u0060, buy it yourself, then rerun.");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DagesBirthdayMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
