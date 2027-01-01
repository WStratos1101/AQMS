// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/SevenCirclesWarMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Legion/MergeShops/SevenCirclesMerge.js");
if (typeof Include === "function") Include("Legion/HeadOfTheLegionBeast.js");

var SevenCirclesWarMerge = globalThis.SevenCirclesWarMerge = class SevenCirclesWarMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.HeadLegionBeast = ["Penance", "Essence of Wrath", "Essence of Violence", "Essence of Treachery", "Souls of Heresy", "Indulgence", "Beast Soul", "Helms of the Seven Circles", "Faces of Violence", "Crown of Wrath", "Stare of Greed", "Gluttony\u0027s Maw", "Aspect of Luxuria", "Face of Treachery"];
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Circles() { return __singleton("SevenCircles"); }
  set Circles(_v) {}
  get SevenCirclesMerge() { return __singleton("SevenCirclesMerge"); }
  set SevenCirclesMerge(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get HeadoftheLegionBeast() { return __singleton("HeadoftheLegionBeast"); }
  set HeadoftheLegionBeast(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Legion Token", "Indulgence", "Beast Soul", "Souls of Heresy", "Essence of Treachery", "Essence of Wrath", "Essence of Violence", "Penance", "Stare of Greed", "Gluttony\u0027s Maw", "Aspect of Luxuria", "Helms of the Seven Circles"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Circles.CirclesWar();
    this.Adv.StartBuyAllMerge("sevencircleswar", 1984, findIngredients, buyOnlyThis, buyMode);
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
        case "Indulgence":
          __self.HeadoftheLegionBeast.Indulgence(quant);
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Beast Soul":
          if (Core.CheckInventory(req.Name, quant)) {
            break;
          }
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.GearStore(false);
          if (Core.CheckInventory("ArchPaladin")) {
            Core.Equip("ArchPaladin");
          } else {
            Core.EquipClass(ClassType.Solo);
          }
          Core.HuntMonster("sevencircleswar", "The Beast", req.Name, quant, false, true);
          __self.Adv.GearStore(true, true);
          break;
        case "Souls of Heresy":
          __self.HeadoftheLegionBeast.SoulsHeresy(quant);
          break;
        case "Penance":
          __self.HeadoftheLegionBeast.Penance(quant);
          break;
        case "Essence of Treachery":
          __self.HeadoftheLegionBeast.EssenceTreachery(quant);
          break;
        case "Essence of Wrath":
          __self.HeadoftheLegionBeast.EssenceWrath(quant);
          break;
        case "Essence of Violence":
          __self.HeadoftheLegionBeast.EssenceViolence(quant);
          break;
        case "Stare of Greed":
        case "Gluttony\u0027s Maw":
        case "Aspect of Luxuria":
          __self.SevenCirclesMerge.BuyAllMerge(req.Name);
          break;
        case "Helms of the Seven Circles":
          __self.HeadoftheLegionBeast.HelmSevenCircles();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SevenCirclesWarMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
