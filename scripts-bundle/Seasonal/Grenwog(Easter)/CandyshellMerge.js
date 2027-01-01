// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/CandyshellMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CandyshellMerge = globalThis.CandyshellMerge = class CandyshellMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Chocolate Eggshells", "Creme Eggshells", "Caramel Eggshells", "Rainbow Eggshells", "Shadow Eggshells", "Chaotic Eggshells", "Golden Eggshells", "Anti-Neggshells", "DraGrenwog Scale"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("grenwog")) {
      return;
    }
    this.Adv.StartBuyAllMerge("grenwog", 1873, findIngredients, buyOnlyThis, buyMode);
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
        case "Chocolate Eggshells":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("GreenguardEast", "Gurushroom", req.Name, quant, req.Temp);
          break;
        case "Creme Eggshells":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("GreenShell", "Tsukumogami", req.Name, quant, req.Temp);
          break;
        case "Caramel Eggshells":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("GreenguardWest", "Kittarian", req.Name, quant, req.Temp);
          break;
        case "Rainbow Eggshells":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Greendragon", "Greenguard Dragon", req.Name, quant, req.Temp);
          break;
        case "Shadow Eggshells":
        case "DraGrenwog Scale":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Grenwog", "Grenwog", req.Name, quant, req.Temp);
          break;
        case "Chaotic Eggshells":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Grenstory", "Imposter Egg", req.Name, quant, req.Temp);
          break;
        case "Golden Eggshells":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Greed", "Treasure Pile", req.Name, quant, req.Temp);
          break;
        case "Anti-Neggshells":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Greymoor", "Spooky Treeant", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CandyshellMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
