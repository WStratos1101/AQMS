// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/DivoraresHoard.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DivoraresHoard = globalThis.DivoraresHoard = class DivoraresHoard {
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
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Confiscated Harp String", "Divorare Horn"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("divorarepass", 2777, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Confiscated Harp String":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10881);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("divorarepass", "Nazarene\u0027s Artist", "Moon Dust Pigment", 12);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Divorare Horn":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10882);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("divorarepass", "Divorare", "Divorare Blood Sample", 1);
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
  const __inst = new DivoraresHoard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
