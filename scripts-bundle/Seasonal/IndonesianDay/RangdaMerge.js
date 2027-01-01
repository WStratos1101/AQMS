// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/IndonesianDay/RangdaMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/IndonesianDay/Rangda.js");

var RangdaMerge = globalThis.RangdaMerge = class RangdaMerge {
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
  get RangdaSeasonal() { return __singleton("RangdaSeasonal"); }
  set RangdaSeasonal(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Abhorrent Remnant", "Batik Fabric", "Benang", "Duskwind Warok Visage", "Elder Warok Morph", "Gendeng\u0027s Wild Axe", "Gendeng\u0027s Wild Hammer", "Ocean Maiden\u0027s Locks", "Rangda\u0027s Mask", "Southern King Hair", "Warok\u0027s Wicked Snapper"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("rangda")) {
      return;
    }
    this.RangdaSeasonal.StoryLine();
    this.Adv.StartBuyAllMerge("rangda", 1901, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Abhorrent Remnant":
        case "Ocean Maiden\u0027s Locks":
        case "Southern King Hair":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("rangda", "Tuyul", req.Name, quant, req.Temp);
          break;
        case "Batik Fabric":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10371);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("rangda", "Rangda", "Rangda Rematched", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Benang":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10372);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("rangda", "Tuyul", "Tuyul Soul", 9);
            Core.HuntMonster("rangda", "Leyak", "Leyak Jaw", 9);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Duskwind Warok Visage":
        case "Elder Warok Morph":
        case "Gendeng\u0027s Wild Axe":
        case "Gendeng\u0027s Wild Hammer":
        case "Rangda\u0027s Mask":
        case "Warok\u0027s Wicked Snapper":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("rangda", "Rangda", req.Name, quant, req.Temp);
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
  const __inst = new RangdaMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
