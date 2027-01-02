// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/ForgottenTombsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ForgottenTombsMerge = globalThis.ForgottenTombsMerge = class ForgottenTombsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Ancient Sigil", "Broken Staff"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("legioncrypt", 1124, findIngredients, buyOnlyThis, buyMode);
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
        case "Ancient Sigil":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(4196, 4197);
          Core.KillMonster("legioncrypt", "r3", "Top", "*", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Broken Staff":
          let staffPieces = ({});
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(9664);
            for (const kvp of __iter(staffPieces)) {
              if (Core.CheckInventory(req.Name, quant)) {
                break;
              }
              Core.EquipClass(kvp.Value.Item2);
              Core.KillMonster("legioncrypt", ((kvp.Key !== "Brutus") ? "r3" : "r9"), ((kvp.Key !== "Brutus") ? "Top" : "Bottom"), ((kvp.Key !== "Brutus") ? "*" : kvp.Key), kvp.Value.Item1);
              Bot.Wait.ForPickup(kvp.Value.Item1);
            }
            Core.EnsureComplete(9664);
          }
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ForgottenTombsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
