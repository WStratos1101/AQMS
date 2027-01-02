// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/InfernalCelestialFinaleMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialPast.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalParadise.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalDianoia.js");

var InfernalCelestialFinaleMerge = globalThis.InfernalCelestialFinaleMerge = class InfernalCelestialFinaleMerge {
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
  get ID() { return __singleton("InfernalDianoia"); }
  set ID(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Infernal Down", "Arthelyn\u0027s Oculus", "Life Spirit"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.ID.Storyline();
    this.Adv.StartBuyAllMerge("infernaldianoia", 2562, findIngredients, buyOnlyThis, buyMode);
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
        case "Infernal Down":
          __self.InfernalDown(quant);
          break;
        case "Arthelyn\u0027s Oculus":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("infernaldianoia", "Fallen Arthelyn", req.Name, quant, false, false);
          break;
        case "Life Spirit":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.KillBossWithSecondary("infernaldianoia", "r7", "Left", 14, 15, req.Name, req.Quantity, req.Temp, false);
          break;
      }
    }
  }
  InfernalDown(quant = 100) {
    if (Core.CheckInventory("Infernal Down", quant)) {
      return;
    }
    Core.FarmingLogger("Infernal Down", quant);
    Core.AddDrop("Infernal Down");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Infernal Down", quant))) {
      Core.EnsureAccept(10095);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("infernaldianoia", "Eudae", "Eudae Metanoia", 3);
      Core.HuntMonster("infernaldianoia", "Avatar of Time", "Avatar of Time\u0027s Hand");
      Core.HuntMonster("infernaldianoia", "Aranx, Nightstar", "Nightstar");
      Core.EnsureComplete(10095);
      Bot.Wait.ForPickup("Infernal Down");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InfernalCelestialFinaleMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
