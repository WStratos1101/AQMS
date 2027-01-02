// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Carnaval/DarkFestaMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Carnaval/DarkFesta.js");

var DarkFestaMerge = globalThis.DarkFestaMerge = class DarkFestaMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DF() { return __singleton("DarkFesta"); }
  set DF(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Pena m\u00E1gica", "Rainha da Bateria", "Rainha da Bateria Headdress", "Rainha da Bateria Headdress \u002B Locks", "Rainha da Bateria Staff", "Rainha da Bateria Feathered Tail", "Rainha da Bateria Feathers"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DF.Storyline();
    this.Adv.StartBuyAllMerge("darkfesta", 1699, findIngredients, buyOnlyThis, buyMode);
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
        case "Pena m\u00E1gica":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("firebird", "Ultra Belo", req.Name, quant, false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Rainha da Bateria":
        case "Rainha da Bateria Headdress":
        case "Rainha da Bateria Headdress \u002B Locks":
        case "Rainha da Bateria Staff":
        case "Rainha da Bateria Feathered Tail":
        case "Rainha da Bateria Feathers":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("darkfesta", "Dark Boitata", req.Name, quant, false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkFestaMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
