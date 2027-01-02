// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/AtlasDowryTreasuryMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Story/Legion/AtlasPromenade.js");
if (typeof Include === "function") Include("Story/Legion/AtlasKingdom.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var AtlasDowryTreasuryMerge = globalThis.AtlasDowryTreasuryMerge = class AtlasDowryTreasuryMerge {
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
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AK() { return __singleton("AtlasKingdom"); }
  set AK(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Atlas Lion Pelt", "Atlas Crest", "Coelho\u0027s Tome", "Blue Dye", "Legion Token"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AK.Storyline();
    this.Adv.StartBuyAllMerge("atlaskingdom", 2565, findIngredients, buyOnlyThis, buyMode);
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
        case "Atlas Lion Pelt":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(10126);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("atlaskingdom", "Atlas Leo", "Leo\u0027s Fang", 6);
            Core.HuntMonster("atlaskingdom", "Atlas Elite", "Elite Pedigree", 6);
            Core.HuntMonster("atlaskingdom", "Executioner Ladon", "Ladon\u0027s Golden Apple");
            Core.EnsureComplete(10126);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Atlas Crest":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("atlaskingdom", "Atlas Light Magus", req.Name, quant, false, false);
          break;
        case "Coelho\u0027s Tome":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("atlaskingdom", "Coelho", req.Name, quant, false, false);
          break;
        case "Blue Dye":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(5898);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ashfallcamp", "Lava Dragoblin", "Supply Chest", 8, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AtlasDowryTreasuryMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
