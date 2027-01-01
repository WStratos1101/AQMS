// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/MurderMoonMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/MurderMoonStory.js");

var MurderMoonMerge = globalThis.MurderMoonMerge = class MurderMoonMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Moon() { return __singleton("MurderMoon"); }
  set Moon(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Cyber Crystal", "S Ring", "Fifth Lord\u0027s Filtrinator", "Dark Helmet", "Dotty", "Dark Tempest Soldier", "Dark Tempest Soldier Helm", "Dark Tempest Soldier Jetpack", "Dark Tempest Soldier Blaster", "Dark Tempest Soldier Laserblade", "Dark Tempest Soldier Pet", "Dark Tempest Soldier Mask"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("murdermoon")) {
      return;
    }
    this.Moon.MurderMoonStory();
    this.Adv.StartBuyAllMerge("murdermoon", 1998, findIngredients, buyOnlyThis, buyMode);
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
        case "Cyber Crystal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8065);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("murdermoon", "r2", "Left", "Tempest Soldier", "Tempest Soldier Badge", 5, false);
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Fifth Lord\u0027s Filtrinator":
        case "S Ring":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("murdermoon", "Fifth Sepulchure", req.Name, quant, false, false);
          break;
        case "Dotty":
        case "Dark Helmet":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("zorbaspalace", "Zorba the Bakk", req.Name, quant, false, false);
          break;
        case "Dark Tempest Soldier":
        case "Dark Tempest Soldier Helm":
        case "Dark Tempest Soldier Jetpack":
        case "Dark Tempest Soldier Blaster":
        case "Dark Tempest Soldier Laserblade":
        case "Dark Tempest Soldier Pet":
        case "Dark Tempest Soldier Mask":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("murdermoon", "Tempest Soldier", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MurderMoonMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
