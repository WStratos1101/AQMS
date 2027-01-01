// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/WitchQueensAtelierMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var WitchQueensAtelierMerge = globalThis.WitchQueensAtelierMerge = class WitchQueensAtelierMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.Adv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = "WitchQueensAtelierMerge";
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Gold Voucher 100k", "Witch Princess\u0027 Hat", "Starlight Chaser\u0027s Morph", "Starlight Chaser\u0027s Visage", "Crystalized Darkovian Tear", "Witch Princess\u0027 Astrolabe", "Galilera"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("birgittaspire", 2751, findIngredients, buyOnlyThis, buyMode);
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
        case "Witch Princess\u0027 Hat":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(10824);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("birgittaspire", "r2", "Left", "Witch Queen Talia", req.Name, quant, false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Crystalized Darkovian Tear":
        case "Witch Princess\u0027 Astrolabe":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("birgittaspire", "r2", "Left", "Witch Queen Talia", req.Name, quant, false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Gold Voucher 100k":
          __self.Farm.Voucher(req.Name, quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WitchQueensAtelierMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
