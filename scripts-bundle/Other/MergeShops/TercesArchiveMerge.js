// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/TercesArchiveMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/NationLoyaltyRewarded.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Nation/MergeShops/NationMerge.js");

var TercesArchiveMerge = globalThis.TercesArchiveMerge = class TercesArchiveMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get juggernaut() { return __singleton("JuggernautItemsofNulgath"); }
  set juggernaut(_v) {}
  get NM() { return __singleton("NationMerge"); }
  set NM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Abyssal Fang", "Unidentified 13", "Diamond of Nulgath", "Dark Crystal Shard", "Tainted Gem", "Totem of Nulgath", "Gem of Nulgath", "Voucher of Nulgath (non-mem)", "Nulgath Armor", "Nulgath Horns", "Battlefiend Blade of Nulgath", "Voucher of Nulgath", "Overfiend Blade of Nulgath", "Blood Gem of the Archfiend", "Blood Star of the Archfiend"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("tercesarchive", 2668, findIngredients, buyOnlyThis, buyMode);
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
        case "Nulgath Horns":
          __self.Nation.NulgathsRouletteofMisfortune(req.Name, req.Quantity);
          break;
        case "Blood Star of the Archfiend":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          __self.NM.BuyAllMerge(req.Name);
          break;
        case "Abyssal Fang":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EnsureAccept((Core.IsMember ? 10559 : 10558));
            Core.KillMonster("tercesarchive", "r7", "Bottom", "Fiend of Voracity", "Voracious Appetite", 1);
            Core.KillMonster("tercesarchive", "r6", "Center", "*", "Double Iris", 6);
            Core.KillMonster("tercesarchive", "r5", "Left", "*", "Twisted Vision", 6);
            Core.EnsureComplete((Core.IsMember ? 10559 : 10558));
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Unidentified 13":
          __self.Nation.FarmUni13(quant);
          break;
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
        case "Dark Crystal Shard":
          __self.Nation.FarmDarkCrystalShard(quant);
          break;
        case "Tainted Gem":
          __self.Nation.FarmTaintedGem(quant);
          break;
        case "Totem of Nulgath":
          __self.Nation.FarmTotemofNulgath(quant);
          break;
        case "Gem of Nulgath":
          __self.Nation.FarmGemofNulgath(quant);
          break;
        case "Voucher of Nulgath (non-mem)":
          __self.Nation.FarmVoucher(false);
          break;
        case "Voucher of Nulgath":
          __self.Nation.FarmVoucher(true, true);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Battlefiend Blade of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Battlefiend_Blade_of_Nulgath);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Nulgath Armor":
          Core.FarmingLogger(req.Name, quant);
          __self.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Nulgath_Armor);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Overfiend Blade of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Overfiend_Blade_of_Nulgath);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Blood Gem of the Archfiend":
          __self.Nation.FarmBloodGem(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TercesArchiveMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
