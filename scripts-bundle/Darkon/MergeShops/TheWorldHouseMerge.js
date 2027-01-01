// Transpiled by AQMS Roslyn AST Transpiler from Darkon/MergeShops/TheWorldHouseMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var TheWorldHouseMerge = globalThis.TheWorldHouseMerge = class TheWorldHouseMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("theworld", 2144, findIngredients, buyOnlyThis, buyMode);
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
        case "Darkon\u0027s Receipt":
          __self.Darkon.FarmReceipt(quant);
          break;
        case "Teeth":
          __self.Darkon.Teeth(quant);
          break;
        case "La\u0027s Gratitude":
          __self.Darkon.LasGratitude(quant);
          break;
        case "Astravian Medal":
          __self.Darkon.AstravianMedal(quant);
          break;
        case "A Melody":
          __self.Darkon.AMelody(quant);
          break;
        case "Bandit\u0027s Correspondence":
          __self.Darkon.BanditsCorrespondence(quant);
          break;
        case "Suki\u0027s Prestige":
          __self.Darkon.SukisPrestiege(quant);
          break;
        case "Ancient Remnant":
          __self.Darkon.AncientRemnant(quant);
          break;
        case "Mourning Flower":
          __self.Darkon.WheelofFortune(quant, 0);
          break;
        case "Unfinished Musical Score":
          __self.Darkon.UnfinishedMusicalScore(quant);
          break;
        case "Darkon\u0027s Instant Noodle":
          __self.Adv.BuyItem("garden", 1831, req.Name, quant);
          break;
        case "Astravia Castle House":
          Core.HuntMonster("astraviajudge", "La", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheWorldHouseMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
