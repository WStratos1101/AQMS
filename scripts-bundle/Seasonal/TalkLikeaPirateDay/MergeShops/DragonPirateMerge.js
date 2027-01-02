// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/DragonPirateMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DragonPirateStory.js");

var DragonPirateMerge = globalThis.DragonPirateMerge = class DragonPirateMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DP() { return __singleton("DragonPirateStory"); }
  set DP(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Draconic Doubloon", "Lightning Pirate\u0027s Machine Pistol", "Lightning Pirate\u0027s Tricorn", "Lightning Pirate\u0027s Tricorn \u002B Locks", "Lightning Pirate\u0027s Tricorn \u002B Eyepatch", "Lightning Pirate\u0027s Tricorn Locks \u002B Eyepatch "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DP.DragonPirate();
    this.Adv.StartBuyAllMerge("dragonpirate", 2048, findIngredients, buyOnlyThis, buyMode);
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
        case "Draconic Doubloon":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8276);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("dragonpirate", "Dragon Gunner", "Pirates Defeated", 10);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Lightning Pirate\u0027s Machine Pistol":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("dragonpirate", "Dragon Pirate", req.Name);
          break;
        case "Lightning Pirate\u0027s Tricorn":
        case "Lightning Pirate\u0027s Tricorn \u002B Locks":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("dragonpirate", "Dragon Gunner", req.Name);
          break;
        case "Lightning Pirate\u0027s Tricorn \u002B Eyepatch":
        case "Lightning Pirate\u0027s Tricorn Locks \u002B Eyepatch":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("dragonpirate", "Dragon Pirate", req.Name);
          break;
        case "Lightning Pirate":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dragonpirate", "Scalebeard", req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonPirateMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
