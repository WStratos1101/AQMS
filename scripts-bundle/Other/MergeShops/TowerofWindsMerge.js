// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/TowerofWindsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Glacera.js");

var TowerofWindsMerge = globalThis.TowerofWindsMerge = class TowerofWindsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get Glacera() { return __singleton("GlaceraStory"); }
  set Glacera(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Frozen Tower Merge Token", "Bits of Cloth", "Pieces of Glass", "Metal bits", "Bits of Hair", "Pieces of Cloth", "Ice Crystals", "Mercury", "Metal Pieces", "Flame of Courage", "Karok\u0027s Glaceran Gem "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("glacera", 1055, findIngredients, buyOnlyThis, buyMode);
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
        case "Frozen Tower Merge Token":
          __self.Glacera.FrozenTower();
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3939);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("frozentower", "Ice Wolf", "Ice Wolf Slain", 7);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bits of Cloth":
        case "Pieces of Glass":
        case "Metal bits":
        case "Bits of Hair":
          Core.EquipClass(ClassType.Farm);
          Core.EnsureAccept(3955);
          Core.HuntMonster("frozentower", "Frostwyrm", req.Name, quant, false);
          break;
        case "Pieces of Cloth":
        case "Ice Crystals":
        case "Metal Pieces":
          Core.EquipClass(ClassType.Farm);
          Core.EnsureAccept(3955);
          Core.HuntMonster("frozentower", "Polar Elemental", req.Name, quant, false);
          break;
        case "Flame of Courage":
          __self.Glacera.FrozenTower();
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3955);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("frozenruins", "Frost Invader", "Spark of Courage");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Karok\u0027s Glaceran Gem":
          Core.EnsureAccept(3955);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("northstar", "Karok The Fallen", req.Name, quant, false);
          break;
        case "Mercury":
          __self.Glacera.FrozenTower();
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3956);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("frozenruins", "Arctic Eel", "Quicker Silver");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TowerofWindsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
