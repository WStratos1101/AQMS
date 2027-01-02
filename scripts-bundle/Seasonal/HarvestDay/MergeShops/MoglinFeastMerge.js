// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/MoglinFeastMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var MoglinFeastMerge = globalThis.MoglinFeastMerge = class MoglinFeastMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Golden Leaves", "Persimmon Branch", "Fall Fruit Basket", "Fae Dust", "Fall Fae Assassin Morph", "Fall Fae Assassin Visage"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.HarvestDay.MoglinFeast();
    this.Adv.StartBuyAllMerge("moglinfeast", 2637, findIngredients, buyOnlyThis, buyMode);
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
        case "Golden Leaves":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EnsureAccept(10498);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("moglinfeast", "Hay Fever Sylph", "Golden Nectar", 6);
            Core.HuntMonster("moglinfeast", "Redcap Mush", "Mushroom Jaw", 6);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("moglinfeast", "Fall Fae Queen", "Fall Diadem");
            Core.EnsureComplete(10498);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Persimmon Branch":
        case "Fall Fruit Basket":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("moglinfeast", "Pumpkin Mimic", req.Name, quant, req.Temp, false);
          break;
        case "Fae Dust":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.KillMonster("moglinfeast", "r7", "Left", "*", req.Name, quant, req.Temp, false);
          break;
        case "Fall Fae Assassin Morph":
        case "Fall Fae Assassin Visage":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("moglinfeast", "Fall Fae Queen", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MoglinFeastMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
