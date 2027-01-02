// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/AdeptisPslamsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/SummerBreak/SunkenCity.js");

var AdeptisPslamsMerge = globalThis.AdeptisPslamsMerge = class AdeptisPslamsMerge {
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
  get SC() { return __singleton("SunkenCity"); }
  set SC(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Sea Creature Membrane", "Oxidized Steel", "Riptide Helicoprion", "Riptide Helicoprion Helm"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.SC.SagaName();
    this.Adv.StartBuyAllMerge("sunkencity", 2588, findIngredients, buyOnlyThis, buyMode);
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
        case "Sea Creature Membrane":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(93822);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, req.Quantity))) {
            Core.HuntMonsterQuest(10275, "sunkencity", "Merdrathoolian");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Oxidized Steel":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(93823);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, req.Quantity))) {
            Core.HuntMonsterQuest(10276, "sunkencity", "Nereid Princess");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Riptide Helicoprion":
        case "Riptide Helicoprion Helm":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(94014);
          Core.HuntMonster("sunkencity", "Nereid Princess", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AdeptisPslamsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
