// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/CelestialSpoilsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/DjinnGate.js");
if (typeof Include === "function") Include("Story/DjinnGuard.js");

var CelestialSpoilsMerge = globalThis.CelestialSpoilsMerge = class CelestialSpoilsMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DjinnGuard() { return __singleton("DjinnGuard"); }
  set DjinnGuard(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Celestial Coin", "Blade of the Fallen Djinn", "Blade of the Djinn King", "Lucky Button"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("djinnguard", 1582, findIngredients, buyOnlyThis, buyMode);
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
        case "Celestial Coin":
          __self.DjinnGuard.CompleteDjinnGuard();
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(6275);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("DjinnGuard", "Air Spirit", "Air Essence", 3, false);
            Core.HuntMonster("DjinnGuard", "Water Spirit", "Water Essence", 3, false);
            Core.HuntMonster("DjinnGuard", "Earth Spirit", "Earth Essence", 3, false);
            Core.HuntMonster("DjinnGuard", "Fire Spirit", "Fire Essence", 3, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Blade of the Fallen Djinn":
        case "Blade of the Djinn King":
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("DjinnGuard", "Image of Crulon", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Lucky Button":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(9836);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("deadmoor", "Toxic Souleater", "Toxic Souleater Venom", 10);
            Core.HuntMonster("moonlab", "Infected Scientist", "Scientist\u0027s Flask", 10);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("deerhunt", "Zweinichthirsch", " Zweinichthirsch Antler");
            Core.EnsureComplete(9836);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CelestialSpoilsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
