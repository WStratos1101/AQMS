// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BackToSchool/YesMaamMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/BackToSchool/YesMaam.js");

var YesMaamMerge = globalThis.YesMaamMerge = class YesMaamMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Chain() { return __singleton("YesMaam"); }
  set Chain(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["1st Grade School Supplies", "Golden Apple", "Beatbox Boombox", "Golden WHYphones", "Old School Selfie Device", "Ace Beat Breaker Morph", "Beat Breaker Beanie Visage", "Beat Breaker Cap Morph", "Beat Breaker Beanie Morph", "Beat Breaker Cap Visage", "Cool Beat Breaker Visage", "Golden WHYphone"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("extracredit")) {
      return;
    }
    if (!Core.isCompletedBefore(10823)) {
      Core.Logger("\u0027Yes Ma\u0027am!\u0027 test chain not complete, doing it first.");
      this.Chain.DoChain();
    }
    this.Adv.StartBuyAllMerge("extracredit", 2749, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "1st Grade School Supplies":
        case "Beatbox Boombox":
        case "Golden WHYphone":
        case "Golden WHYphones":
        case "Old School Selfie Device":
        case "Cool Beat Breaker Visage":
        case "Beat Breaker Beanie Morph":
        case "Beat Breaker Beanie Visage":
        case "Beat Breaker Cap Morph":
        case "Beat Breaker Cap Visage":
        case "Ace Beat Breaker Morph":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("extracredit", "r6", "Left", "Mind-Controlled Porkon", req.Name, quant, false);
          break;
        case "Golden Apple":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8793);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("extracredit", "Dogear", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Gold Voucher 25k":
          __self.Farm.Voucher(req.Name, quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YesMaamMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
