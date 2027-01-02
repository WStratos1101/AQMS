// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/CarolingMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CarolingMerge = globalThis.CarolingMerge = class CarolingMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Red Ribbon", "Wrapping Paper", "Icy Fur", "Silver Tinsel", "Aurum Wings Blade", "Jingle Bells", "Brunswick Leo Scion", "Brunswick Leo\u0027s Requiem", "Brunswick Leo Scion Cane", "Spearmint Candy Cane", "100 Pound Gift", "Chill Hoodie Outfit", "Chill Hat \u002B Hair", "Chill Hat \u002B Locks", "Chill Hat Morph", "Chill Hat Visage", "Fishy Cream Candy Cane Guest", "Moglinberry Candy Cane Guest", "Blue Cheese Candy Cane Guest"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("caroltown", 2197, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        case "Aurum Wings Blade":
        case "Brunswick Leo Scion":
        case "Brunswick Leo\u0027s Requiem":
        case "Brunswick Leo Scion Cane":
        case "Spearmint Candy Cane":
        case "100 Pound Gift":
        case "Chill Hoodie Outfit":
        case "Chill Hat \u002B Hair":
        case "Chill Hat \u002B Locks":
        case "Chill Hat Visage":
        case "Chill Hat Morph":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonsterMapID("caroltown", 6, req.Name, quant, false);
          break;
        case "Red Ribbon":
        case "Silver Tinsel":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("caroltown", "Frostval Tree", req.Name, req.Quantity, req.Temp);
          break;
        case "Jingle Bells":
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9520);
          Core.HuntMonster("caroltown", "Frostval Deer", req.Name, quant, false);
          Bot.Wait.ForPickup(req.ID);
          Core.CancelRegisteredQuests();
          break;
        case "Icy Fur":
        case "Wrapping Paper":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("caroltown", "Krumpet", req.Name, quant, false);
          break;
        case "Fishy Cream Candy Cane Guest":
        case "Blue Cheese Candy Cane Guest":
        case "Moglinberry Candy Cane Guest":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("caroltown", "Gift Delivery", req.Name, quant, req.Temp, false);
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CarolingMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
