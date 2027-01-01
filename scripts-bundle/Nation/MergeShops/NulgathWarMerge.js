// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/NulgathWarMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var NulgathWarMerge = globalThis.NulgathWarMerge = class NulgathWarMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Archfiend\u0027s Favor", "Nulgath\u0027s Approval", "Diamond of Nulgath", "Unidentified 13", "Totem of Nulgath", "Tainted Gem", "Primal Dread Fang", "Random Weapon of Nulgath", "Blood Gem of the Archfiend", "Voucher of Nulgath (non-mem)", "Gem of Nulgath", "Dark Crystal Shard", "Unidentified 27", "Bone Dust"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("evilwarnul", 452, findIngredients, buyOnlyThis, buyMode);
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
        case "Archfiend\u0027s Favor":
          __self.Nation.ApprovalAndFavor(0, quant);
          break;
        case "Nulgath\u0027s Approval":
          __self.Nation.ApprovalAndFavor(quant, 0);
          break;
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
        case "Unidentified 13":
          __self.Nation.FarmUni13(quant);
          break;
        case "Totem of Nulgath":
          __self.Nation.FarmTotemofNulgath(quant);
          break;
        case "Tainted Gem":
          __self.Nation.FarmTaintedGem(quant);
          break;
        case "Random Weapon of Nulgath":
        case "Primal Dread Fang":
          __self.Nation.Supplies(req.Name, quant);
          break;
        case "Blood Gem of the Archfiend":
          __self.Nation.FarmBloodGem(quant);
          break;
        case "Voucher of Nulgath (non-mem)":
          __self.Nation.FarmVoucher(false);
          break;
        case "Gem of Nulgath":
          __self.Nation.FarmGemofNulgath(quant);
          break;
        case "Dark Crystal Shard":
          __self.Nation.FarmDarkCrystalShard(quant);
          break;
        case "Unidentified 27":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(584);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Nation.Supplies("Unidentified 26");
            __self.Nation.FarmTaintedGem(5);
            Core.ResetQuest(7551);
            Core.DarkMakaiItem("Dark Makai Sigil");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bone Dust":
          __self.Farm.BattleUnderB(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NulgathWarMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
