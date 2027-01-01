// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/NeighBeleenMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/AprilFools/Magicmeadow.js");

var NeighBeleenMerge = globalThis.NeighBeleenMerge = class NeighBeleenMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get MM() { return __singleton("Magicmeadow"); }
  set MM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Furry Ticket", "Floofy Ticket", "Fancy Ticket", "Hoppy Ticket", "Mushy Ticket", "Pwny Ticket", "Slobber Ticket"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.MM.CompleteStory();
    this.Adv.StartBuyAllMerge("magicmeaderp", 2251, findIngredients, buyOnlyThis, buyMode);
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
        case "Furry Ticket":
        case "Slobber Ticket":
        case "Floofy Ticket":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9185);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.GetMapItem(11466, "magicmeaderp");
            Core.GetMapItem(11467, "magicmeaderp");
            Core.GetMapItem(11468, "magicmeaderp");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Fancy Ticket":
        case "Hoppy Ticket":
        case "Mushy Ticket":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9186);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.GetMapItem(11469, "magicmeaderp");
            Core.GetMapItem(11470, "magicmeaderp");
            Core.GetMapItem(11471, "magicmeaderp");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Pwny Ticket":
        case "Bony Ticket":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9187);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.GetMapItem(11472, "magicmeaderp");
            Core.GetMapItem(11473, "magicmeaderp");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NeighBeleenMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
