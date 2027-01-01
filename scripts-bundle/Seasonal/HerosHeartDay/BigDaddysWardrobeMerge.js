// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/BigDaddysWardrobeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HerosHeartDay/TunnelOfLove.js");

var BigDaddysWardrobeMerge = globalThis.BigDaddysWardrobeMerge = class BigDaddysWardrobeMerge {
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
  get TOL() { return __singleton("TunnelOfLove"); }
  set TOL(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Heart-Shaped Gem", "Lovely Laurel", "Burning Flame", "Moth-Spun Silk", "Pink Diamond", "Silphium Love Potions"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("tunneloflove")) {
      return;
    }
    this.TOL.Storyline();
    this.Adv.StartBuyAllMerge("tunneloflove", 2560, findIngredients, buyOnlyThis, buyMode);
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
        case "Heart-Shaped Gem":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("tunneloflove", "Love Knight", req.Name, quant, req.Temp, false);
          break;
        case "Lovely Laurel":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(10072, ["tunneloflove", "Love Knight", ClassType.Farm], ["tunneloflove", "Oubliette", ClassType.Solo], ["tunneloflove", "Rosey Moth", ClassType.Farm]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Burning Flame":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("tunneloflove", "Galanoth", req.Name, quant, req.Temp, false);
          break;
        case "Moth-Spun Silk":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("tunneloflove", "Rosey Moth", req.Name, quant, req.Temp, false);
          break;
        case "Pink Diamond":
        case "Silphium Love Potions":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("tunneloflove", "Oubliette", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BigDaddysWardrobeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
