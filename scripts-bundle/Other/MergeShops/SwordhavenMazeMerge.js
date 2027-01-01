// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/SwordhavenMazeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var SwordhavenMazeMerge = globalThis.SwordhavenMazeMerge = class SwordhavenMazeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Aspiring Extinction Aficionado", "Extinction Artist\u0027s Pigment", "Feral Boar\u0027s Hide", "Ghost\u0027s Garment", "Prisoner\u0027s Chain", "Extinction Artist\u0027s Hair", "Extinction Artista\u0027s Locks", "90 Degree Rotator", "Instrument of Destruction"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("swordhavenmaze", 2740, findIngredients, buyOnlyThis, buyMode);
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
        case "Feral Boar\u0027s Hide":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("swordhavenmaze", "Feral Boar", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Ghost\u0027s Garment":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("swordhavenmaze", "Noble Ghost", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Prisoner\u0027s Chain":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("swordhavenmaze", "Undead Prisoner", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "90 Degree Rotator":
        case "Extinction Artist\u0027s Pigment":
        case "Aspiring Extinction Aficionado":
        case "Extinction Artist\u0027s Hair":
        case "Extinction Artista\u0027s Locks":
        case "Instrument of Destruction":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("swordhavenmaze", "Aficionado Cosima", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SwordhavenMazeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
