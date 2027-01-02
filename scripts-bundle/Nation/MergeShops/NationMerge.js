// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/NationMerge.cs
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
if (typeof Include === "function") Include("CoreStory.js");

var NationMerge = globalThis.NationMerge = class NationMerge {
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
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get NLR() { return __singleton("NationLoyaltyRewarded"); }
  set NLR(_v) {}
  get NSOD() { return __singleton("CoreNSOD"); }
  set NSOD(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Diamond Badge of Nulgath", "Emblem of Nulgath", "Blood Gem of the Archfiend", "Totem of Nulgath", "Void Aura", "Archfiend\u0027s Favor"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("shadowblast", 1206, findIngredients, buyOnlyThis, buyMode);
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
        case "Diamond Badge of Nulgath":
          __self.NLR.FarmQuest([req.Name], quant);
          break;
        case "Emblem of Nulgath":
          __self.Nation.EmblemofNulgath(quant);
          break;
        case "Blood Gem of the Archfiend":
          __self.Nation.FarmBloodGem(quant);
          break;
        case "Totem of Nulgath":
          __self.Nation.FarmTotemofNulgath(quant);
          break;
        case "Void Aura":
          __self.NSOD.VoidAuras(quant);
          break;
        case "Archfiend\u0027s Favor":
          __self.Nation.ApprovalAndFavor(0, quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NationMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
