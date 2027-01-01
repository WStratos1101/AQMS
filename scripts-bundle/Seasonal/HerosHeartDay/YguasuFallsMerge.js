// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/YguasuFallsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/HerosHeartDay/YguasuFalls.js");

var YguasuFallsMerge = globalThis.YguasuFallsMerge = class YguasuFallsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get YguasuFalls() { return __singleton("YguasuFalls"); }
  set YguasuFalls(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Lovely Silk", "Bolsa da M\u00E3e D\u0027\u00E1gua", "Espelho da M\u00E3e D\u0027\u00E1gua"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("yguasu")) {
      Core.Logger("Seasonal map, unavaible.");
      return;
    }
    this.YguasuFalls.DoStory();
    this.Adv.StartBuyAllMerge("yguasu", 2413, findIngredients, buyOnlyThis, buyMode);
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
        case "Lovely Silk":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9588);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("yguasu", "r3", "Left", "*", "Giggling Mask", 10, false);
            Core.KillMonster("yguasu", "r4", "Left", "*", "Wolfman Talisman", 10, false);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("yguasu", "r5", "Left", "*", "M\u0027Boi\u0027s Throat", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bolsa da M\u00E3e D\u0027\u00E1gua":
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.KillMonster("yguasu", "r5", "Left", "M\u0027Boi", false);
          }
          Bot.Wait.ForPickup(req.ID);
          break;
        case "Espelho da M\u00E3e D\u0027\u00E1gua":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuestChoose(9610, 83981, ["canalshore", "Trapped Snack", ClassType.Farm], ["cursedshop", "Ghost Vase", ClassType.Farm], ["terradefesta", "Baron Sunday", ClassType.Solo]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YguasuFallsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
