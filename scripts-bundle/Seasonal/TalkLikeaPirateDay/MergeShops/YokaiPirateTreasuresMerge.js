// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/YokaiPirateTreasuresMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");
if (typeof Include === "function") Include("CoreStory.js");

var YokaiPirateTreasuresMerge = globalThis.YokaiPirateTreasuresMerge = class YokaiPirateTreasuresMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DOY() { return __singleton("CoreDOY"); }
  set DOY(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Pirate\u0027s Rag", "Yokai Gunpowder", "Coastal Raider\u0027s Beard", "Maurader\u0027s Mane", "Maurader\u0027s Mane \u002B Beard", "Disguised Pirate\u0027s Hair", "Disguised Pirate\u0027s Tricorn", "Disguised Pirate\u0027s BattleGear", "Disguised Pirate\u0027s EyePatch", "Swashbuckler\u0027s Rapier", "Disguised Pirate\u0027s Cutlass"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DOY.YokaiPirate();
    this.Adv.StartBuyAllMerge("yokaipirate", 2337, findIngredients, buyOnlyThis, buyMode);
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
        case "Pirate\u0027s Rag":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9388);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("yokaipirate", "Lord Brentan", "Gold Leaf Brooch");
            Core.HuntMonster("yokaipirate", "Neverglades  Knight", "Knight\u0027s Emblem", 7);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("yokaipirate", "Disguised Pirate", "Yokai Pirate\u0027s Piece", 7);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Yokai Gunpowder":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("yokaipirate", "Serpent Warrior Monster", req.Name, quant, req.Temp);
          break;
        case "Maurader\u0027s Mane":
        case "Maurader\u0027s Mane \u002B Beard":
        case "Disguised Pirate\u0027s Hair":
        case "Coastal Raider\u0027s Beard":
        case "Disguised Pirate\u0027s Tricorn":
        case "Disguised Pirate\u0027s BattleGear":
        case "Disguised Pirate\u0027s Cutlass":
        case "Disguised Pirate\u0027s EyePatch":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("yokaipirate", "Disguised Pirate", req.Name, quant, req.Temp);
          break;
        case "Swashbuckler\u0027s Rapier":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("yokaipirate", "Neverglades  Knight", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiPirateTreasuresMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
