// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/TrenchObserveMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/AbyssalZoneMerge.js");

var TrenchObserveMerge = globalThis.TrenchObserveMerge = class TrenchObserveMerge {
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
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get AZM() { return __singleton("AbyssalZoneMerge"); }
  set AZM(_v) {}
  ScriptMain(Bot) {
    this.ProtectRequiredItems();
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  ProtectRequiredItems() {
    let items = ["Undine Base Scrip", "Dark Elf Pearl", "Ashray Elf Warden", "Ashray Elf Top Knot", "Ashray Elf Locks", "Ashray Top Knot and Horns", "Ashray Locks and Horns", "Coastal Corona", "Golden Ashray Trident", "Dancer\u0027s Sea Streams"];
    for (const item of __iter(items)) {
      if (!(Core.BankingBlackList || []).includes(item)) {
        (Core.BankingBlackList.push(item));
      }
    }
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.ProtectRequiredItems();
    this.AOR.DeepWater();
    this.Adv.StartBuyAllMerge("trenchobserve", 2316, findIngredients, buyOnlyThis, buyMode);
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
        case "Undine Base Scrip":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("sunlightzone", "Infernal Illusion", req.Name, quant, false, false);
          break;
        case "Dark Elf Pearl":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(9339);
            Core.HuntMonster("trenchobserve", "Lady Noelle", "Noelle\u0027s Brooch", false);
            Core.HuntMonster("trenchobserve", "Sea Spirit", "Green Sea Jelly", 2, false);
            Core.HuntMonster("trenchobserve", "Necro Adipocere", "Elf Adipocere", false);
            Core.EnsureComplete(9339);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Ashray Elf Top Knot":
        case "Ashray Elf Warden":
        case "Ashray Elf Locks":
        case "Ashray Top Knot and Horns":
        case "Ashray Locks and Horns":
        case "Coastal Corona":
        case "Golden Ashray Trident":
        case "Dancer\u0027s Sea Streams":
          __self.AZM.BuyAllMerge(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TrenchObserveMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
