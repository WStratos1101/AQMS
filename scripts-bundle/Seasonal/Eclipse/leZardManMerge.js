// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Eclipse/leZardManMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Summer2015AdventureMap/CoreSummer.js");

var leZardManMerge = globalThis.leZardManMerge = class leZardManMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Coll() { return __singleton("CoreSummer"); }
  set Coll(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Cosmic Dust", "Cosmic Aura", "Astral Alignment Sword", "Astral Alignment Swords"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Farm.Experience(95);
    this.Coll.Deadmoor();
    this.Adv.StartBuyAllMerge("battleon", 2428, findIngredients, buyOnlyThis, buyMode);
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
        case "Cosmic Dust":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(9678);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("starsinc", "r2", "Left", "*", "Star Dust", 30, false);
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Cosmic Aura":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9679);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("blackholesun", "Black Light Elemental", "Black Light Aura", 7);
            Core.KillMonster("dreadspace", "r22", "Left", "Troblor", "Star Scrap Metal", 10, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonsterMapID("whitehole", 49, "Vortex Essence", 12);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Astral Alignment Sword":
        case "Astral Alignment Swords":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("starfield", "Astral Spirit", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new leZardManMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
