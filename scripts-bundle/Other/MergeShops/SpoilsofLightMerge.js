// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/SpoilsofLightMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var SpoilsofLightMerge = globalThis.SpoilsofLightMerge = class SpoilsofLightMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Apprentice of the Light", "Medal of Light", "Furred Ruff of the Light", "Apprentice of the Light Hair", "Apprentice of the Light Locks", "Medal of Honor", "Citadel\u0027s Light Blade", "Medal of Justice"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("lightguardwar", 1643, findIngredients, buyOnlyThis, buyMode);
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
        case "Apprentice of the Light":
        case "Furred Ruff of the Light":
        case "Apprentice of the Light Hair":
        case "Apprentice of the Light Locks":
        case "Citadel\u0027s Light Blade":
        case "Medal of Light":
        case "Medal of Honor":
        case "Medal of Justice":
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(6560, 6561, 6562, 6563, 6566);
          Core.KillMonster("lightguardwar", "r2", "Left", "Citadel Crusader", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SpoilsofLightMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
