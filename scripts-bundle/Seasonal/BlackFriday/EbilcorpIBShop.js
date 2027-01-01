// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/EbilcorpIBShop.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/EbilCorpIB.js");

var EbilcorpIBShop = globalThis.EbilcorpIBShop = class EbilcorpIBShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get EbilCorp() { return __singleton("EbilCorpIB"); }
  set EbilCorp(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Broken RAM Stick", "Casual Minion Hair", "Casual Minion Locks", "Casual Minion Skelewings", "Dark Cost Cutter Scythe", "Dark Cost Cutter Scythes", "V01d @ur@ ver7.5k"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("ebilcorpib")) {
      Core.Logger("Map is not in season", true);
      return;
    }
    this.EbilCorp.Storyline();
    this.Adv.StartBuyAllMerge("ebilcorpib", 2815, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Broken RAM Stick":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(10969);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("ebilcorpib", "IB Printer", "Corrupted Hardware", 5);
            Core.HuntMonster("ebilcorpib", "Ebilcorp IB Drone", "Corrupted Headsets", 12);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Casual Minion Hair":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("ebilcorpib", "Ebilcorp IB Drone", req.Name, quant, req.Temp);
          break;
        case "Casual Minion Locks":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("ebilcorpib", "Ebilcorp IB Drone II", req.Name, quant, req.Temp);
          break;
        case "Casual Minion Skelewings":
        case "Dark Cost Cutter Scythe":
        case "Dark Cost Cutter Scythes":
        case "V01d @ur@ ver7.5k":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ebilcorpib", "IB Printer", req.Name, quant, req.Temp);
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
  const __inst = new EbilcorpIBShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
