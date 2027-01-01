// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/InfernalParadiseMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialPast.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalParadise.js");

var InfernalParadiseMerge = globalThis.InfernalParadiseMerge = class InfernalParadiseMerge {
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
  get IP() { return __singleton("InfernalParadise"); }
  set IP(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Celestial Seal", "Golden Scale", "Golden Badge", "Golden Wing", "Golden Rune", "Laurel Crown", "Divine Down", "Infernal Mage\u0027s Incantation", "Malxas\u0027 Shed Feather", "Infernal Token", "Champion Sash", "Celestial Quintessence", "Infernalis Penna", "Infernalis Oculus"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.IP.Storyline();
    this.Adv.StartBuyAllMerge("infernalparadise", 2561, findIngredients, buyOnlyThis, buyMode);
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
        case "Celestial Seal":
        case "Golden Scale":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("goldenarena", "Blessed Dragon", req.Name, quant, false, false);
          break;
        case "Golden Badge":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("goldenarena", "Blessed Inquisitor", req.Name, quant, false, false);
          break;
        case "Golden Wing":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("goldenarena", "Blessed Gladius", req.Name, quant, false, false);
          break;
        case "Golden Rune":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("goldenarena", "Blessed Karok", req.Name, quant, false, false);
          break;
        case "Laurel Crown":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("goldenarena", "Queen of Hope", req.Name, quant, false, false);
          break;
        case "Divine Down":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(10082);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("infernalparadise", "Akh-a", "Hybrid Feathers", 4);
            Core.EquipClass(ClassType.Dodge);
            Core.HuntMonster("infernalparadise", "Azalith", "Azalith\u0027s Horn");
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("infernalparadise", "Infernal Knight", "Knight\u0027s Broken Halo", 8);
            Core.EnsureComplete(10082);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Infernal Mage\u0027s Incantation":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("infernalparadise", "Infernal Mage", req.Name, quant, false, false);
          break;
        case "Malxas\u0027 Shed Feather":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("infernalparadise", "Infernal Malxas", req.Name, quant, false, false);
          break;
        case "Infernal Token":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Celestialrealm", "Fallen Knight", req.Name, quant, false, false);
          break;
        case "Champion Sash":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("celestialarenad", "Aranx", req.Name, quant, false, false);
          break;
        case "Celestial Quintessence":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("celestialpast", "r2", "Left", "*", req.Name, quant, false, false);
          break;
        case "Infernalis Penna":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(9887);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("champazalith", "Maah-na", "Maah-na\u0027s Wing");
            Core.HuntMonster("champazalith", "Akh-a", "Akh-a\u0027s Wing");
            Core.EnsureComplete(9887);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Infernalis Oculus":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(9888, ["champazalith", "Azalith", ClassType.Solo]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InfernalParadiseMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
