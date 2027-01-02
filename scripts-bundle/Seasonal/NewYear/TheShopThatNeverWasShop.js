// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/NewYear/TheShopThatNeverWasShop.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var TheShopThatNeverWasShop = globalThis.TheShopThatNeverWasShop = class TheShopThatNeverWasShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Calladus Anomaly", "Pure Aeternus Phaser", "Pure Aeternus Phasers", "Pure Historia Phaser", "Pure Historia Phasers", "Pure Praeteritum Phaser", "Pure Praeteritum Phasers", "Pure Reliquum Phaser", "Pure Reliquum Phasers"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("possibility", 2840, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Calladus Anomaly":
          Core.FarmingLogger(req.Name, quant);
          let remnant = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c || [])[0] ?? null))(__c.Requirements)))(Core.EnsureLoad(11011)));
          if ((remnant == null)) {
            Core.Logger("Could not load the requirements of quest 11011.");
            break;
          }
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(11011);
          try {
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
              Core.HuntMonster("possibility", "Calladus, Dragon Master", remnant.Name, remnant.Quantity, remnant.Temp);
              Bot.Wait.ForPickup(req.Name);
            }
          } finally {
            Core.CancelRegisteredQuests();
          }
          break;
        case "Pure Aeternus Phaser":
        case "Pure Aeternus Phasers":
        case "Pure Historia Phaser":
        case "Pure Historia Phasers":
        case "Pure Praeteritum Phaser":
        case "Pure Praeteritum Phasers":
        case "Pure Reliquum Phaser":
        case "Pure Reliquum Phasers":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("possibility", "Calladus, Dragon Master", req.Name, quant, req.Temp);
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger(`The bot hasn't been taught how to get ${req.Name}.`, shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheShopThatNeverWasShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
