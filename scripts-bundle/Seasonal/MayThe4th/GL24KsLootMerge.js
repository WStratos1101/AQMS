// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/GL24KsLootMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/MurderMoonStory.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/TwigguHunt.js");

var GL24KsLootMerge = globalThis.GL24KsLootMerge = class GL24KsLootMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get TH() { return __singleton("TwigguHunt"); }
  set TH(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Salvaged Droid Part", "GL-1ST", "GL-1ST Helm", "GL-1ST Mask", "GL-1ST Visor", "GL-1ST Pronged Spear", "GL-1ST Pronged Spears", "GL-1ST Salvage Axe", "GL-1ST Salvage Axes", "GL-1ST Salvage Gun", "GL-1ST Salvage Guns", "Seraphic Fourth Morph", "Seraphic Fourth Beard Morph", "Seraphic Fourth Visage"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.TH.Storyline();
    this.Adv.StartBuyAllMerge("twigguhunt", 2437, findIngredients, buyOnlyThis, buyMode);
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
        case "Salvaged Droid Part":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9703);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("twigguhunt", "r2", "Down", "*", "Broken Droid Part", 300, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "GL-1ST":
        case "GL-1ST Helm":
        case "GL-1ST Mask":
        case "GL-1ST Visor":
        case "Seraphic Fourth Morph":
        case "Seraphic Fourth Beard Morph":
        case "Seraphic Fourth Visage":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("twigguhunt", "Twiggu", req.Name, quant, false, false);
          break;
        case "GL-1ST Pronged Spear":
        case "GL-1ST Pronged Spears":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("twigguhunt", "Bodyguard Droid", req.Name, quant, false, false);
          break;
        case "GL-1ST Salvage Axe":
        case "GL-1ST Salvage Axes":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("twigguhunt", "Scout Droid", req.Name, quant, false, false);
          break;
        case "GL-1ST Salvage Gun":
        case "GL-1ST Salvage Guns":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("twigguhunt", "Infantry Droid", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GL24KsLootMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
