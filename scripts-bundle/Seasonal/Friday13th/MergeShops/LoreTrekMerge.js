// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/MergeShops/LoreTrekMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/Story/CoreFriday13th.js");

var LoreTrekMerge = globalThis.LoreTrekMerge = class LoreTrekMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get F13() { return __singleton("CoreFriday13th"); }
  set F13(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["LoreTrek Token", "Matted Dust Bunny"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.F13.Wormhole();
    this.Adv.StartBuyAllMerge("wormhole", 1250, findIngredients, buyOnlyThis, buyMode);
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
        case "LoreTrek Token":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("wormhole", "r2", "Left", "*", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Matted Dust Bunny":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5067);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("wormhole", "r5", "Left", "Blue Trobbolier", "Blue Trobbolier Fluff", 4);
            Core.KillMonster("wormhole", "r8", "Left", "Purple Trobbolier", "Purple Trobbolier Fluff", 4);
            Core.KillMonster("wormhole", "r8", "Left", "Green Trobbolier", "Green Trobbolier Fluff", 4);
            Core.KillMonster("wormhole", "r5", "Left", "Red Trobbolier", "Red Trobbolier Fluff", 4);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LoreTrekMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
