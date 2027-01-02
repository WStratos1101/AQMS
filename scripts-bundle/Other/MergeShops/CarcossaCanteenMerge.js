// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/CarcossaCanteenMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/ForgeMalenoMerge.js");

var CarcossaCanteenMerge = globalThis.CarcossaCanteenMerge = class CarcossaCanteenMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get FMM() { return __singleton("ForgeMalenoMerge"); }
  set FMM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Yew Ember", "Mystic Topaz", "White Flame of Albedo", "Noelle Warden Morph", "Noelle Warden Visage", "Cape of the Noelle Knight", "Stars of Capella", "Noelle Warden Bob", "Noelle Warden Ponytail"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.ForgeAlbedo();
    this.Adv.StartBuyAllMerge("forgealbedo", 2624, findIngredients, buyOnlyThis, buyMode);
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
        case "White Flame of Albedo":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EnsureAccept(10423);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("forgealbedo", "Defensive Turret", "Corrosive Sublimate", 9);
            Core.HuntMonster("forgealbedo", "Defense Droid", "Calx", 6);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("forgealbedo", "Flame of Albedo", "Albedo Flicker");
            Core.EnsureComplete(10423);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Noelle Warden Morph":
        case "Noelle Warden Visage":
        case "Cape of the Noelle Knight":
        case "Noelle Warden Bob":
        case "Noelle Warden Ponytail":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("thelimacity", "Noelle Knight", req.Name, quant, req.Temp, false);
          break;
        case "Stars of Capella":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("forgealbedo", "Flame of Albedo", req.Name, quant, req.Temp, false);
          break;
        case "Yew Ember":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("warwickforest", "Rubedo Elemental", req.Name, quant, false);
          break;
        case "Mystic Topaz":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("thelimacity", "Noelle Knight", req.Name, quant, false, false);
          break;
        case "Blade of Maleno":
          __self.FMM.BuyAllMerge(req.Name);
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
  const __inst = new CarcossaCanteenMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
