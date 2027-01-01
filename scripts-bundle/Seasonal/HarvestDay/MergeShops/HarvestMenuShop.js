// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/HarvestMenuShop.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var HarvestMenuShop = globalThis.HarvestMenuShop = class HarvestMenuShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Bone Harvester Eye", "Bone Harvester Morph", "Hans\u0027 Chore Voucher"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.HarvestDay.CharityFeast();
    this.Adv.StartBuyAllMerge("charityfeast", 2811, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Bone Harvester Eye":
        case "Bone Harvester Morph":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("charityfeast", "Fall Fae Queen", req.Name, quant, req.Temp);
          break;
        case "Bone Harvester Gaze":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("charityfeast", "Sluagh King", req.Name, quant, req.Temp);
          break;
        case "Hans\u0027 Chore Voucher":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 10949 : 10948));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("charityfeast", "Sluagh King", "Sluagh King\u0027s Crescent", 1);
            Core.HuntMonster("charityfeast", "Fall Fae Queen", "Fall Queen\u0027s Acorn", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger(`The bot hasn't been taught how to get ${req.Name}.`, shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HarvestMenuShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
