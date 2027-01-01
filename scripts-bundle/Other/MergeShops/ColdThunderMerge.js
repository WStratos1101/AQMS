// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ColdThunderMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var ColdThunderMerge = globalThis.ColdThunderMerge = class ColdThunderMerge {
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
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get CoreAOR() { return __singleton("CoreAOR"); }
  set CoreAOR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Skye\u0027s Lightning", "Electrifying Zilla Tail", "Electrifying Zilla Bag"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CoreAOR.ColdThunder();
    this.Adv.StartBuyAllMerge("coldthunder", 2467, findIngredients, buyOnlyThis, buyMode);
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
        case "Skye\u0027s Lightning":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9834);
          __self.CoreAOR.ColdThunderBoss(req.Name, quant, req.Temp);
          Bot.Wait.ForPickup("Skye\u0027s Lightning");
          break;
        case "Electrifying Zilla Tail":
        case "Electrifying Zilla Bag":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("castlegaheris", "Energy Elemental", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ColdThunderMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
