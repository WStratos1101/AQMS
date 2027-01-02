// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/ShadowDragonShinobiMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ShadowDragonShinobiMerge = globalThis.ShadowDragonShinobiMerge = class ShadowDragonShinobiMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({})];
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
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Dragon Shinobi Token "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("blackfridaywar")) {
      Core.Logger("This merge shop is seasonal only.");
      return;
    }
    this.Adv.StartBuyAllMerge("blackfridaywar", 756, findIngredients, buyOnlyThis, buyMode);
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
        case "Dragon Shinobi Token":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          if (Bot.Quests.IsAvailable(7924)) {
            Core.RegisterQuests(7924);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("shadowfortress", "1st Head of Orochi", "Perfect Orochi Scales", 10, false, false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          } else {
            Core.EquipClass(ClassType.Farm);
            Core.RegisterQuests(7815);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("blackfridaywar", "Deal Bot 2.0", "EbilCorp Bots Battled", 20, false);
              Core.HuntMonsterMapID("blackfridaywar", 3, "EbilCorp Shoppers Saved", 20, false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowDragonShinobiMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
