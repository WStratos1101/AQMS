// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/LothianTreasuryMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/FelixsGildedGearMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/LoughshineLootMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/LiaTaraHillLootMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/ColdThunderMerge.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesMerge/QueenIona.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");

var LothianTreasuryMerge = globalThis.LothianTreasuryMerge = class LothianTreasuryMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get FGGM() { return __singleton("FelixsGildedGearMerge"); }
  set FGGM(_v) {}
  get LLM() { return __singleton("LoughshineLootMerge"); }
  set LLM(_v) {}
  get LTHLM() { return __singleton("LiaTaraHillLootMerge"); }
  set LTHLM(_v) {}
  get CTM() { return __singleton("ColdThunderMerge"); }
  set CTM(_v) {}
  get QI() { return __singleton("QueenIona"); }
  set QI(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Lothian\u0027s Lightning", "Skye\u0027s Lightning", "Dark Thunder Master Locks", "Dark Lightning Gloria", "Skye Nobility Sash", "Priestess Eire\u0027s Cletin\u00E9", "Skye Warden of the East", "Skye Warden of the West", "Skye Warden of the South", "Queen Iona\u0027s Royal Attire"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.TerminaTemple(true);
    this.Adv.StartBuyAllMerge("queeniona", 2475, findIngredients, buyOnlyThis, buyMode);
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
        case "Lothian\u0027s Lightning":
        case "Dark Thunder Master Locks":
        case "Dark Lightning Gloria":
        case "Skye Nobility Sash":
          Core.FarmingLogger(req.Name, quant);
          __self.QI.Fight(req.Name, req.Quantity, true);
          break;
        case "Skye\u0027s Lightning":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9834);
          __self.AOR.ColdThunderBoss(req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Priestess Eire\u0027s Cletin\u00E9":
          Core.FarmingLogger(req.Name, quant);
          __self.AOR.ColdThunderBoss(req.Name, quant, false);
          break;
        case "Skye Warden of the East":
          Core.FarmingLogger(req.Name, quant);
          __self.FGGM.BuyAllMerge(req.Name);
          break;
        case "Skye Warden of the West":
          Core.FarmingLogger(req.Name, quant);
          __self.LLM.BuyAllMerge(req.Name);
          break;
        case "Skye Warden of the South":
          Core.FarmingLogger(req.Name, quant);
          __self.LTHLM.BuyAllMerge(req.Name);
          break;
        case "Queen Iona\u0027s Royal Attire":
          Core.FarmingLogger(req.Name, quant);
          __self.CTM.BuyAllMerge(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LothianTreasuryMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
