// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/IndonesianDay/RoyalWentiraMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/IndonesianDay/Wentira.js");

var RoyalWentiraMerge = globalThis.RoyalWentiraMerge = class RoyalWentiraMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Wen() { return __singleton("Wentira"); }
  set Wen(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Wentiran Seal", "Broken Tusk", "Gold Nugget", "Ancient Bone"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Wen.Storyline();
    this.Adv.StartBuyAllMerge("wentira", 2318, findIngredients, buyOnlyThis, buyMode);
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
        case "Wentiran Seal":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9342);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("wentira", "Pesugihan Boar", "Boar Leather", 6, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("wentira", "Kabasaran Waranei", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Gold Nugget":
        case "Broken Tusk":
        case "Beloved Blessing Hair":
        case "Uncut Ruby":
        case "Beloved Blessing Locks":
        case "Blessed Beloved\u0027s Kris Knife":
        case "Wiracana Fan":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("wentira", "Pesugihan Boar", req.Name, quant, false, false);
          break;
        case "Ancient Bone":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("wentira", "Kabasaran Waranei", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RoyalWentiraMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
