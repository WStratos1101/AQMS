// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/CelestimasMarketShop.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");

var CelestimasMarketShop = globalThis.CelestimasMarketShop = class CelestimasMarketShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Frost() { return __singleton("CoreFrostvale"); }
  set Frost(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Black Ice Dragonslayer Armet", "Black Ice Dragonslayer Helm", "Netherfell Dragonsbane"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("dragonfrostval")) {
      Core.Logger("Map is not in season", true);
      return;
    }
    this.Frost.DragonFrostval();
    this.Adv.StartBuyAllMerge("dragonfrostval", 2818, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Black Ice Dragonslayer Armet":
        case "Black Ice Dragonslayer Helm":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dragonfrostval", "DragonMaster Auriga", req.Name, quant, req.Temp);
          break;
        case "Netherfell Dragonsbane":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 10985 : 10984));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("dragonfrostval", "DragonMaster Auriga", "Auriga\u0027s Pendant", 1);
            Core.HuntMonster("dragonfrostval", "Black Ice Dragon", "Black Ice Scale", 2);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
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
  const __inst = new CelestimasMarketShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
