// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/EbilCorpHQMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var EbilHQMerge = globalThis.EbilHQMerge = class EbilHQMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.NeededItems = ["EbilCoin", "Ebil Operative", "Ebil Operative Hair \u002B Mask", "Ebil Operative Protective Gear", "Ebil Operative Hair \u002B Muffler", "Ebil Operative Hair \u002B Scarf", "Ebil Operative Edgy Hair \u002B Mask", "Ebil Operative Edgy Protective Gear", "Ebil Operative Edgy Hair \u002B Scarf", "Ebil Operative Edgy Hair \u002B Muffler", "Ebil Operative Mask Helm", "Ebil Operative Helm \u002B Scarf", "Ebil Operative Hood \u002B Mask", "Ebil Operative Crossed Baton Blades", "Ebil Operative Cape", "Ebil Operative Baton Blade", "Ebil Operative Death Blade", "Ebil Operative Long Baton", "Ebil Operative Tactical Rifle"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(this.NeededItems || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.HarvestDay.EbilCorpHQ();
    Core.AddDrop(this.NeededItems);
    this.Adv.StartBuyAllMerge("ebilcorphq", 2067, findIngredients, buyOnlyThis, buyMode);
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
        case "EbilCoin":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(8408);
            Core.HuntMonster("ebilcorphq", "Master Chairman", "Master Chairman Destroyed (again)", 10);
            Core.EnsureCompleteMulti(8408);
          }
          break;
        case "Ebil Operative":
        case "Ebil Operative Hair \u002B Mask":
        case "Ebil Operative Protective Gear":
        case "Ebil Operative Hair \u002B Muffler":
        case "Ebil Operative Hair \u002B Scarf":
        case "Ebil Operative Edgy Hair \u002B Mask":
        case "Ebil Operative Edgy Protective Gear":
        case "Ebil Operative Edgy Hair \u002B Scarf":
        case "Ebil Operative Edgy Hair \u002B Muffler":
        case "Ebil Operative Mask Helm":
        case "Ebil Operative Helm \u002B Scarf":
        case "Ebil Operative Hood \u002B Mask":
        case "Ebil Operative Crossed Baton Blades":
        case "Ebil Operative Cape":
        case "Ebil Operative Baton Blade":
        case "Ebil Operative Death Blade":
        case "Ebil Operative Long Baton":
        case "Ebil Operative Tactical Rifle":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ebilcorphq", "Master Chairman", req.Name, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EbilHQMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
