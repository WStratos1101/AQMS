// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/AlnswickCastleMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var AlnswickCastleMerge = globalThis.AlnswickCastleMerge = class AlnswickCastleMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Candy Dragon Egg", "Jiangshi", "Jiangshi Hair", "Jiangshi Locks", "Jiangshi Hat", "Jiangshi Cap", "Jiangshi Talisman Hair", "Jiangshi Talisman Locks", "Jiangshi Bandages"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("cursedcastle")) {
      return;
    }
    this.CoreMogloween.CursedCastle();
    this.Adv.StartBuyAllMerge("cursedcastle", 2360, findIngredients, buyOnlyThis, buyMode);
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
        case "Candy Dragon Egg":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9455);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("cursedcastle", "Luminous Fungus", "Grilled Shroom Caps", 6);
            Core.HuntMonster("cursedcastle", "Noble Gargoyle", "Decorated Gargoyle", 6);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("cursedcastle", "Unborn Brood", "Unborn Brood Defeated");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Jiangshi":
        case "Jiangshi Hair":
        case "Jiangshi Cap":
        case "Jiangshi Locks":
        case "Jiangshi Bandages":
        case "Jiangshi Talisman Locks":
        case "Jiangshi Talisman Hair":
        case "Jiangshi Hat":
          Core.HuntMonster("cursedcastle", "Noble Ghost", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AlnswickCastleMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
