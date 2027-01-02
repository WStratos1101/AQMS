// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/UndeadSnugglegramsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HerosHeartDay/heartsdaygrave.js");

var UndeadSnugglegramsMerge = globalThis.UndeadSnugglegramsMerge = class UndeadSnugglegramsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get heartsdaygrave() { return __singleton("HeartsDayGrave"); }
  set heartsdaygrave(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Heart of Steel", "Doomknight Tyrant Helm", "Doomknight Tyrant Skull", "Ether of Darkness"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.heartsdaygrave.DoStory();
    this.Adv.StartBuyAllMerge("heartsdaygrave", 2682, findIngredients, buyOnlyThis, buyMode);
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
        case "Heart of Steel":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.RegisterQuests((!Core.IsMember ? 10602 : 10603));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("heartsdaygrave", "Illusionist Zio", "Zio\u0027s Discount Chocolates");
            Core.HuntMonster("heartsdaygrave", "Warlord Vaioh", "Vaioh\u0027s Snugglegram");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Doomknight Tyrant Skull":
        case "Doomknight Tyrant Helm":
        case "Ether of Darkness":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("heartsdaygrave", "Warlord Vaioh", req.Name, req.Quantity, req.Temp);
          Core.CancelRegisteredQuests();
          break;
        case "Gold Voucher 25k":
          __self.Farm.Voucher(req.Name, req.Quantity);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UndeadSnugglegramsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
