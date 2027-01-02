// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FableForestMergeShop[Mem].cs
if (typeof Include === "function") Include("Story/FableForest.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var FableForestMerge = globalThis.FableForestMerge = class FableForestMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Plain Dragon Tail", "Wind Stone", "Earth Stone", "OakHeart Helm", "Fire Stone", "Water Stone", "OakHeart ArmBlades", "Chaos Stone", "Not Quite Dread Mask", "Not Quite Dread Shape", "Hydra Cape", "Dreadspider Cape", "Dreadspider Abdomen", "Red Dragon Morph", "Faerie Botanis Sword"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("fableforest", 815, findIngredients, buyOnlyThis, buyMode);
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
        case "Wind Stone":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3316);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("fableforest", "Wind Elemental", "Wind Aura", 5);
            Core.HuntMonster("fableforest", "Forest Fury", "Forest Fury Feather", 5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Earth Stone":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(3317);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("fableforest", "Earth Elemental", "Earth Aura", 5, false);
            Core.HuntMonster("fableforest", "Undead Satyr", "Satyr Hoof", 5, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Fire Stone":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(3314);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("fableforest", "Fire Elemental", "Fire Aura", 5);
            Core.HuntMonster("fableforest", "Bloodwolf", "Bloodwolf Pelt", 5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Water Stone":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(3315);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("fableforest", "Water Elemental", "Water Aura", 5);
            Core.HuntMonster("fableforest", "Aqueevil", "Aqueevil Spirit", 5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Chaos Stone":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(3318);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("fableforest", "Forest Guardian", "Chaos Aura");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Plain Dragon Tail":
        case "OakHeart Helm":
        case "OakHeart ArmBlades":
        case "Not Quite Dread Mask":
        case "Not Quite Dread Shape":
        case "Hydra Cape":
        case "Dreadspider Cape":
        case "Dreadspider Abdomen":
        case "Red Dragon Morph":
        case "Faerie Botanis Sword":
          __self.Adv.BuyItem("fableforest", 814, req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FableForestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
