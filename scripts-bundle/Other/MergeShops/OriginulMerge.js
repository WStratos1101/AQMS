// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/OriginulMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var OriginulMerge = globalThis.OriginulMerge = class OriginulMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("originul", 1962, findIngredients, buyOnlyThis, buyMode);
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
        case "Fiend Emblem":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(7890);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("originul", "r5", "Right", "*", "Essence of The Citadel", 30);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("originul", "Fiend Champion", "Champion\u0027s Essence");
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
        case "Totem of Nulgath":
          __self.Nation.FarmTotemofNulgath(quant);
          break;
        case "Tainted Gem":
          __self.Nation.FarmTaintedGem(quant);
          break;
        case "Essence of Nulgath":
          __self.Nation.EssenceofNulgath(quant);
          break;
        case "Blood Gem of the Archfiend":
          __self.Nation.FarmBloodGem(quant);
          break;
        case "Voucher of Nulgath (non-mem)":
          __self.Nation.FarmVoucher(false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new OriginulMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
