// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/AiwassBlessingsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var AiwassBlessingsMerge = globalThis.AiwassBlessingsMerge = class AiwassBlessingsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Yew Ember", "Aiwass Diamond", "Drow Silver", "Adamas Tenebris Drow", "Adamas Tenebris Hair", "Adamas Tenebris Locks", "Farblight Fur", "Enchanted Tenebris Drow", "Enchanted Tenebris Hair", "Enchanted Tenebris Locks"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.SanctuaryAiwass();
    this.Adv.StartBuyAllMerge("sanctuaryaiwass", 2619, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        case "Gold Voucher 100K":
          __self.Farm.Voucher(req.Name, req.Quantity);
          break;
        case "Yew Ember":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("warwickforest", "Rubedo Elemental", req.Name, quant, false);
          break;
        case "Aiwass Diamond":
          let questID = (Core.IsMember ? 10387 : 10385);
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(questID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Sal Alembroth");
            Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Milk of Sulfur");
            Core.HuntMonster("sanctuaryaiwass", "Anima Animus Aiwass", "Aeon Dream");
          }
          Core.CancelRegisteredQuests();
          break;
        case "Drow Silver":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("thelimacity", "Drow Soldier", req.Name, quant, false);
          break;
        case "Adamas Tenebris Drow":
        case "Adamas Tenebris Hair":
        case "Adamas Tenebris Locks":
        case "Enchanted Tenebris Drow":
        case "Enchanted Tenebris Hair":
        case "Enchanted Tenebris Locks":
        case "Farblight Fur":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("sanctuaryaiwass", "Anima Animus Aiwass", req.Name, req.Quantity, req.Temp);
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
  const __inst = new AiwassBlessingsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
