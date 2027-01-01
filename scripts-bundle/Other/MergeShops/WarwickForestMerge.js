// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/WarwickForestMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/FortLumaForgeMerge.js");

var WarwickForestMerge = globalThis.WarwickForestMerge = class WarwickForestMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get FLF() { return __singleton("FortLumaForgeMerge"); }
  set FLF(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Red Flame of Rubedo", "Yew Ember"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.WarWickForest();
    this.Adv.StartBuyAllMerge("warwickforest", 2706, findIngredients, buyOnlyThis, buyMode);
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
        case "Red Flame of Rubedo":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.RegisterQuests((Core.IsMember ? 10689 : 10688));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.KillMonster("warwickforest", "r10", "Bottom", "*", "Rubedo Flicker");
            Core.HuntMonster("warwickforest", "Idea of a Champion", "Kolr\u0027s Needle");
            Core.HuntMonster("warwickforest", "Rubedo Match", "Alkahest", 100);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Yew Ember":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("warwickforest", "Rubedo Elemental", req.Name, quant, false);
          break;
        case "Blade of Citrinitas":
          __self.FLF.BuyAllMerge(req.Name);
          break;
        case "Aiwass Diamond":
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests((Core.IsMember ? 10387 : 10385));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Sal Alembroth");
            Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Milk of Sulfur");
            Core.HuntMonster("sanctuaryaiwass", "Anima Animus Aiwass", "Aeon Dream");
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WarwickForestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
