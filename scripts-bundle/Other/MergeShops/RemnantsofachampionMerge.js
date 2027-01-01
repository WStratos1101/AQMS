// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/RemnantsofachampionMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/CarcossaCanteenMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/ForgeMalenoMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/FortLumaForgeMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/WarwickForestMerge.js");

var RemnantsofachampionMerge = globalThis.RemnantsofachampionMerge = class RemnantsofachampionMerge {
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
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get WFM() { return __singleton("WarwickForestMerge"); }
  set WFM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Great Flame of Yew", "Cinders of a Champion", "Blade of Rubedo"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.RubedoPeak();
    this.Adv.StartBuyAllMerge("flameusurper", 2711, findIngredients, buyOnlyThis, buyMode);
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
        case "Great Flame of Yew":
        case "Cinders of a Champion":
          Core.Logger("As of the time of making this, the bot *Cannot* farm this item. farm it yourself manaully then rerun this.");
          break;
        case "Blade of Rubedo":
          __self.WFM.BuyAllMerge(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RemnantsofachampionMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
