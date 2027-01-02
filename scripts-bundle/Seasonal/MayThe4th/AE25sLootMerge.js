// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/AE25sLootMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/MurderMoonStory.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/TwigguHunt.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/AE25Story.js");

var AE25sLootMerge = globalThis.AE25sLootMerge = class AE25sLootMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AE25() { return __singleton("AE25Quests"); }
  set AE25(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Obliterator Droid\u0027s Generator", "Droid Scrap"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AE25.Storyline();
    this.Adv.StartBuyAllMerge("twigguhunt", 2575, findIngredients, buyOnlyThis, buyMode);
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
        case "Obliterator Droid\u0027s Generator":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if (Core.IsMember) {
              Core.HuntMonsterQuest(10229, "twigguhunt", "Obliterator Droid");
            }
            Core.HuntMonsterQuest(10228, "twigguhunt", "Obliterator Droid");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Droid Scrap":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("twigguhunt", "r2", "Down", "*", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AE25sLootMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
