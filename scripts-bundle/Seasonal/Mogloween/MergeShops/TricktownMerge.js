// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/TricktownMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var TricktownMerge = globalThis.TricktownMerge = class TricktownMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Treats", "Ghastly Gummy "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("tricktown")) {
      return;
    }
    this.CoreMogloween.TrickTown();
    this.Adv.StartBuyAllMerge("tricktown", 2179, findIngredients, buyOnlyThis, buyMode);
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
        case "Treats":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.AddDrop("Treats");
            Core.Join("tricktown");
            Core.KillMonster("trickortreat", "Enter", "Spawn", "Trick or Treater");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Ghastly Gummy":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(8936);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("tricktown", "Madam Ester", "Crystalized Slime", 1);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("tricktown", "Decay Spirit", "Decay Essence", 10);
            Core.HuntMonster("tricktown", "Rotting Mound", "Melty Scabs", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TricktownMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
