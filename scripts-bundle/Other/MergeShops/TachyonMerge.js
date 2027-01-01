// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/TachyonMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var TachyonMerge = globalThis.TachyonMerge = class TachyonMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Tachyon Core Piece", "Blue Powercell", "Blue Overdrive", "Blue Tachyon Grip", "Blue Tachyon Trigger", "Orange Powercell", "Orange Overdrive", "Orange Tachyon Grip", "Orange Tachyon Trigger", "Saeculum Gem "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.IsMember) {
      Core.Logger("This Merge Requires Membership.");
      return;
    }
    this.TOD.DeepSpace();
    this.Adv.StartBuyAllMerge("tachyon", 1251, findIngredients, buyOnlyThis, buyMode);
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
        case "Blue Overdrive":
        case "Blue Powercell":
        case "Blue Tachyon Trigger":
        case "Blue Tachyon Grip":
          if (!Core.CheckInventory("Orange Tachyon Blade")) {
            __self.BuyAllMerge("Orange Tachyon Blade");
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5084);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("tachyon", "Svelgr the Devourer", "Svelgr the Devourer Defeated", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Tachyon Core Piece":
        case "Orange Overdrive":
        case "Orange Tachyon Grip":
        case "Orange Tachyon Trigger":
        case "Orange Powercell":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5083);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("tachyon", "Svelgr the Devourer", "Svelgr the Devourer Defeated", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Saeculum Gem":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5085);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("tachyon", "Svelgr the Devourer", "Svelgr Fang", false);
            Core.HuntMonster("portalwar", "Chronorysa", "Sands of Time", 6, false);
            Core.HuntMonster("portalmaze", "Time Wraith", "Wraith Wisp", 12, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TachyonMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
