// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ChaosLabMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ChaosLab.js");

var ChaosLabMerge = globalThis.ChaosLabMerge = class ChaosLabMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get ChaosLab() { return __singleton("ChaosLabStory"); }
  set ChaosLab(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Chaorrupted Hamster", "Crystallized Chaos", "Daimyo"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("chaoslab", 887, findIngredients, buyOnlyThis, buyMode);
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
        case "Chaorrupted Hamster":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("chaoslab", "Chaotic Server Hamster", req.Name, false, false);
          break;
        case "Crystallized Chaos":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("chaoslab", "Chaorrupted Moglin", req.Name, quant, false, false);
          break;
        case "Daimyo":
          Core.BuyItem("necropolis", 422, "Daimyo");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChaosLabMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
