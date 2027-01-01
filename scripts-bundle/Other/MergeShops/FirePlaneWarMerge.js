// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FirePlaneWarMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var FirePlaneWarMerge = globalThis.FirePlaneWarMerge = class FirePlaneWarMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("fireplanewar", 2006, findIngredients, buyOnlyThis, buyMode);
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
        case "Elemental Embers":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8125, 8126);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.KillMonster("fireplanewar", "r5", "Right", "*", "War Medal", 5, false);
            Core.KillMonster("fireplanewar", "r5", "Right", "*", "Mega War Medal", 3, false);
            Bot.Wait.ForPickup(req.ID);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Burnt Cinders":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8131);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("fireplanewar", "ShadowClaw", "ShadowClaw Defeated", false);
            Bot.Wait.ForPickup(req.ID);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Seared Ashes":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("fireplanewar", "ShadowFlame Phedra", req.Name, quant, false);
            Bot.Wait.ForPickup(req.ID);
          }
          break;
        case "ShadowFlame Flamberge":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.BuyItem("fireplanewar", 2007, req.Name, quant);
            Bot.Wait.ForPickup(req.ID);
          }
          break;
        case "Refulgent Flamberge":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("fireplanewar", "Shadowflame Soldier", req.Name, quant, false);
            Bot.Wait.ForPickup(req.ID);
          }
          break;
        case "ShadowFlame Great Harp":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.BuyItem("fireplanewar", 2007, req.Name, quant);
            Bot.Wait.ForPickup(req.ID);
          }
          break;
        case "Vulcan Great Harp":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("fireplanewar", "Shadefire Onslaught", req.Name, quant, false);
            Bot.Wait.ForPickup(req.ID);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FirePlaneWarMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
