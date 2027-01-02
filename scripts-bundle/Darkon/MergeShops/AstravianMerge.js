// Transpiled by AQMS Roslyn AST Transpiler from Darkon/MergeShops/AstravianMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var AstravianMerge = globalThis.AstravianMerge = class AstravianMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["The Moon\u0027s Head", "La\u0027s Gratitude", "The Moon\u0027s Cloak", "Astravian Sickle", "Astravian Urban Duelist Locks", "Astravian Urban Duelist Hair", "Sheathed Urban Duelist Katana", "Urban Duelist Katana and Sheath", "Condensed Aversion"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Astravia.Astravia();
    this.Adv.StartBuyAllMerge("astravia", 1987, findIngredients, buyOnlyThis, buyMode);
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
        case "La\u0027s Gratitude":
          __self.Darkon.LasGratitude(quant);
          break;
        case "The Moon\u0027s Head":
        case "The Moon\u0027s Cloak":
          Core.HuntMonster("astravia", "The Moon", req.Name, false);
          break;
        case "Astravian Sickle":
        case "Sheathed Urban Duelist Katana":
        case "Urban Duelist Katana and Sheath":
        case "Condensed Aversion":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("astravia", "Creature 28", req.Name, quant, false, false);
          break;
        case "Astravian Urban Duelist Locks":
        case "Astravian Urban Duelist Hair":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("astravia", "Creature 27", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AstravianMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
