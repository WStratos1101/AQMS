// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/LoughshineLootMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var LoughshineLootMerge = globalThis.LoughshineLootMerge = class LoughshineLootMerge {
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
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Salvaged Skye Armament", "Speirling Dagger", "Speirling Daggers", "Solid Gold Alloy", "Skye Executor Hooded Locks", "Skye Executor\u0027s Cloak"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.Loughshine();
    this.Adv.StartBuyAllMerge("loughshine", 2452, findIngredients, buyOnlyThis, buyMode);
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
        case "Salvaged Skye Armament":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("castleeblana", "Skye Warrior", req.Name, quant, req.Temp, false);
          break;
        case "Speirling Dagger":
        case "Speirling Daggers":
        case "Skye Executor Hooded Locks":
        case "Skye Executor\u0027s Cloak":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("loughshine", "Skye Executor", req.Name, quant, req.Temp, false);
          break;
        case "Solid Gold Alloy":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9765);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("loughshine", "Scorched Elder Yew", "Yew Root", 100, false);
            Core.HuntMonster("loughshine", "Energy Elemental", "Ion Particles", 60, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("loughshine", "Warden Iseul", "Gold Pendant", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LoughshineLootMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
