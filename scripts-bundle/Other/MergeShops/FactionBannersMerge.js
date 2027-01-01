// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FactionBannersMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var FactionBannersMerge = globalThis.FactionBannersMerge = class FactionBannersMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Blighted Deer\u0027s Hide", "Blighted Lion\u0027s Fang", "Blighted Wolf\u0027s Blood", "Blighted Dragon\u0027s Bone", "Northern Crown", "Winter Throne"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("snowmore", 1717, findIngredients, buyOnlyThis, buyMode);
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
        case "Blighted Deer\u0027s Hide":
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("snowmore", "Blighted Deer", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Blighted Lion\u0027s Fang":
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("snowmore", "Blighted Lion", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Blighted Wolf\u0027s Blood":
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("snowmore", "Blighted Wolf", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Blighted Dragon\u0027s Bone":
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("snowmore", "Blighted Dragon", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Northern Crown":
        case "Winter Throne":
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("snowmore", "Jon S\u0027NOOOOOOO", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FactionBannersMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
