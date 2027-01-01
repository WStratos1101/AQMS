// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ArchFiendWarlordMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");

var ArchFiendWarlordMerge = globalThis.ArchFiendWarlordMerge = class ArchFiendWarlordMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get WPE() { return __singleton("WillpowerExtraction"); }
  set WPE(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("tercessuinotlim", 1820, findIngredients, buyOnlyThis, buyMode);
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
        case "Unidentified 36":
          Core.EquipClass(ClassType.Farm);
          __self.HB.FreshSouls(1, 0);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Diamond of Nulgath":
          Core.EquipClass(ClassType.Farm);
          __self.Nation.FarmDiamondofNulgath(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Bone Dust":
          Core.EquipClass(ClassType.Farm);
          __self.Farm.BattleUnderB("Bone Dust", quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Gem of Nulgath":
          Core.EquipClass(ClassType.Farm);
          __self.Nation.FarmGemofNulgath(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Blood Gem of the Archfiend":
          Core.EquipClass(ClassType.Farm);
          __self.Nation.FarmBloodGem(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Fresh Soul":
          Core.EquipClass(ClassType.Farm);
          __self.HB.FreshSouls(0, quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Unidentified 13":
          Core.EquipClass(ClassType.Farm);
          __self.Nation.FarmUni13(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Unidentified 34":
          Core.EquipClass(ClassType.Farm);
          __self.WPE.Unidentified34(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Voucher of Nulgath (non-mem)":
          Core.EquipClass(ClassType.Farm);
          __self.Nation.FarmVoucher(false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Voucher of Nulgath":
          Core.EquipClass(ClassType.Farm);
          __self.Nation.FarmVoucher(true);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Dark Crystal Shard":
          Core.EquipClass(ClassType.Farm);
          __self.Nation.FarmDarkCrystalShard(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Totem of Nulgath":
          Core.EquipClass(ClassType.Farm);
          __self.Nation.FarmTotemofNulgath(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Strand of Vath\u0027s Hair":
          Core.EquipClass(ClassType.Farm);
          Core.KillVath(req.Name, quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Unidentified 25":
          Core.EquipClass(ClassType.Farm);
          __self.Adv.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArchFiendWarlordMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
