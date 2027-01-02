// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/EctocaveMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var EctocaveMerge = globalThis.EctocaveMerge = class EctocaveMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Ichorus Scythe Piece", "Ichorus Egg", "Pure Ichor Gem", "Slime", "Dragon Rogue", "Dragon Rogue Klinge", "Dragon Rogue Hood", "Dragon Rogue Twin Klinge Cape", "Piece of Fabric", "Bone"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("ectocave", 1039, findIngredients, buyOnlyThis, buyMode);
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
        case "Ichorus Scythe Piece":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3874);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ectocave", "Ichor Dracolich", "Uncut Emerald", 9);
            Core.HuntMonster("ectocave", "Ektorax", "Brilliant Diamond");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Ichorus Egg":
          if (!Bot.Player.IsMember()) {
            break;
          }
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("ectocave", "Ektorax", req.Name, quant, req.Temp);
          break;
        case "Pure Ichor Gem":
          if (!Bot.Player.IsMember()) {
            break;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3873);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ectocave", "Ichor Draconian", "Uncut Ichor Gem", 50, req.Temp);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Slime":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("ectocave", "Swamp Lurker", req.Name, quant, req.Temp);
          break;
        case "Dragon Rogue Klinge":
        case "Dragon Rogue":
        case "Dragon Rogue Hood":
        case "Dragon Rogue Twin Klinge Cape":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ectocave", "Ektorax", req.Name, quant, req.Temp, false);
          break;
        case "Piece of Fabric":
        case "Bone":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("ectocave", "Ichor Draconian", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EctocaveMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
