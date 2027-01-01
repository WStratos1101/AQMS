// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/DragonCapitalMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DragonCapitalStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DragonPirateStory.js");

var DragonCapitalMerge = globalThis.DragonCapitalMerge = class DragonCapitalMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DCS() { return __singleton("DragonCapitalStory"); }
  set DCS(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Dragon King\u0027s Favor", "Regal Pirate Fleet", "Regal Pirate Leggings", "Regal Pirate\u0027s Hat", "Regal Pirate\u0027s Accessories", "Regal Pirate\u0027s Hat \u002B Locks", "Regal Pirate\u0027s Accessories \u002B Locks", "Regal Pirate\u0027s Wheel", "Regal Pirate\u0027s Rapier", "Regal Pirate\u0027s Accoutrements", "Formal Pirate Fleet", "Formal Pirate Leggings", "Regal Pirate\u0027s Cape \u002B Wheel "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DCS.DragonCapital();
    this.Adv.StartBuyAllMerge("dragoncapital", 2053, findIngredients, buyOnlyThis, buyMode);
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
        case "Dragon King\u0027s Favor":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8288);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("dragoncapital", "Titan Leech", "Titan Leftovers Defeated", 6);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Regal Pirate Fleet":
        case "Regal Pirate Leggings":
        case "Regal Pirate\u0027s Hat":
        case "Regal Pirate\u0027s Accessories":
        case "Regal Pirate\u0027s Hat \u002B Locks":
        case "Regal Pirate\u0027s Accessories \u002B Locks":
        case "Regal Pirate\u0027s Rapier":
        case "Regal Pirate\u0027s Accoutrements":
        case "Formal Pirate Fleet":
        case "Formal Pirate Leggings":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dragoncapital", "Leviathanius", req.Name, false);
          break;
        case "Regal Pirate\u0027s Wheel":
        case "Regal Pirate\u0027s Cape \u002B Wheel":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dragoncapital", "Empowered Scalebeard", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonCapitalMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
