// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/CrescentMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CrescentMerge = globalThis.CrescentMerge = class CrescentMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Royce\u0027s Direclaw", "Spectral Lycan", "Spectral Lycan\u0027s Hood", "Spectral Lycan\u0027s Morph", "Spectral Lycan\u0027s Backfur", "Howling Spectral Lycan", "Spectral Ground Flames", "Spectral Lycan\u0027s Spear", "Spectral Lycan\u0027s Claws "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("crescentmoon")) {
      return;
    }
    this.Adv.StartBuyAllMerge("crescentmoon", 2172, findIngredients, buyOnlyThis, buyMode);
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
        case "Royce\u0027s Direclaw":
        case "Spectral Lycan":
        case "Spectral Lycan\u0027s Hood":
        case "Spectral Lycan\u0027s Morph":
        case "Spectral Lycan\u0027s Backfur":
        case "Howling Spectral Lycan":
        case "Spectral Ground Flames":
        case "Spectral Lycan\u0027s Spear":
        case "Spectral Lycan\u0027s Claws":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("crescentmoon", "Royce", req.Name, quant, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CrescentMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
