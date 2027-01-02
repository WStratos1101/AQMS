// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/MergeShops/HollowbornLoveCasterMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");

var HollowbornLoveCasterMerge = globalThis.HollowbornLoveCasterMerge = class HollowbornLoveCasterMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["NCS Gem", "Hollow Soul", "Love Potion"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("shadowrealm", 2422, findIngredients, buyOnlyThis, buyMode);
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
        case "NCS Gem":
          __self.Daily.NCSGem(quant);
          Core.Logger(`${req.Name} is a daily drop, you need ${(quant - Bot.Inventory.GetQuantity(req.Name))} more to buy this item. Run the script again tomorrow if you don't have enough.`);
          break;
        case "Hollow Soul":
          __self.HS.GetYaSoulsHeeeere(quant);
          break;
        case "Love Potion":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9643);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("sewerpink", "Sewer1", "Left", "*", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HollowbornLoveCasterMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
