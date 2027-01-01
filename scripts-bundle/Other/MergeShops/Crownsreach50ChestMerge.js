// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/Crownsreach50ChestMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");
if (typeof Include === "function") Include("Other/ShadowflameWarMedal.js");

var Crownsreach50ChestMerge = globalThis.Crownsreach50ChestMerge = class Crownsreach50ChestMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get SWM() { return __singleton("ShadowflameWarMedal"); }
  set SWM(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["ShadowFlame Battle Staff", "ShadowFlame War Medal", "ShadowFlame Battle Spear", "ShadowFlame Broadsword "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("chaosamulet", 1915, findIngredients, buyOnlyThis, buyMode);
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
        case "ShadowFlame Battle Spear":
        case "ShadowFlame Battle Staff":
          Core.FarmingLogger(req.Name, quant);
          __self.SWM.Medals(100);
          __self.Adv.BuyItem("chaosamulet", 1914, req.Name);
          break;
        case "ShadowFlame War Medal":
          Core.FarmingLogger(req.Name, quant);
          __self.SWM.Medals(quant);
          break;
        case "ShadowFlame Broadsword":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("chaosamulet", "Goldun", req.Name, quant);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Crownsreach50ChestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
