// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/SunsetTreasuresMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var SunsetTreasuresMerge = globalThis.SunsetTreasuresMerge = class SunsetTreasuresMerge {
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
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Anqa\u0027s Feather", "Glowing Ember", "Golden Firebird\u0027s Spear", "Golden Firebird\u0027s Blade", "Golden Firebird\u0027s Blades", "Miniature Phoenix Guest"] || [])));
    if ((!(Bot.ShowMessageBox("this script requires you to kill an ultra, so just run this on like 7 accounds... continue?", "**WARNING**", true) === true))) {
      Bot.StopSync();
    }
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("sunsetdunes", 2451, findIngredients, buyOnlyThis, buyMode);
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
        case "Anqa\u0027s Feather":
        case "Glowing Ember":
        case "Golden Firebird\u0027s Spear":
        case "Golden Firebird\u0027s Blade":
        case "Golden Firebird\u0027s Blades":
        case "Miniature Phoenix Guest":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(["Glowing Ember", "Golden Firebird\u0027s Spear", "Golden Firebird\u0027s Blade", "Golden Firebird\u0027s Blades", "Miniature Phoenix Guest"]);
          Core.RegisterQuests(9752);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("sunsetdunes", "Firebird Anqa", req.Name, quant, req.Temp);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SunsetTreasuresMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
