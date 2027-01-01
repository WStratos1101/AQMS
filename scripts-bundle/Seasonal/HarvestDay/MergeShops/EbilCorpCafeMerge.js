// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/EbilCorpCafeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var EbilCorpCafeMerge = globalThis.EbilCorpCafeMerge = class EbilCorpCafeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get HD() { return __singleton("CoreHarvestDay"); }
  set HD(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Tin Can of ???", "PACVEC Mach 1.0", "PACVEC Helm", "PACVEC Visor", "PACVEC Guard", "PACVEC Battle Wings", "PACVEC Battle Hammer", "PACVEC Railgun", "PACVEC Alien"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("ebiltakeover")) {
      return;
    }
    this.HD.EpilTakeOver();
    this.Adv.StartBuyAllMerge("ebiltakeover", 2190, findIngredients, buyOnlyThis, buyMode);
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
        case "Tin Can of ???":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8971);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ebiltakeover", "Smorgasbord", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "PACVEC Mach 1.0":
        case "PACVEC Helm":
        case "PACVEC Visor":
        case "PACVEC Guard":
        case "PACVEC Battle Wings":
        case "PACVEC Battle Hammer":
        case "PACVEC Railgun":
        case "PACVEC Alien":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ebilmech", "Ebil Mech Dragon", req.Name, quant, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EbilCorpCafeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
