// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/LegionPyromancerMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Other/Materials/DarknessShard.js");
if (typeof Include === "function") Include("CoreDailies.js");

var LegionPyromancerMerge = globalThis.LegionPyromancerMerge = class LegionPyromancerMerge {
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
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get DShard() { return __singleton("DarknessShard"); }
  set DShard(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("underworld", 1734, findIngredients, buyOnlyThis, buyMode);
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
        case "Crystallized Blood":
          Core.FarmingLogger(req.Name, quant);
          if (!Bot.Quests.IsAvailable(793)) {
            return;
          }
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(6976);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("underworld", "Bloodfiend", "Fiend Blood", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Legion Token":
          Core.FarmingLogger(req.Name, quant);
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Flaming Skull":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("underworld", "Frozen Pyromancer", req.Name, quant, false);
          break;
        case "Darkness Shard":
          Core.FarmingLogger(req.Name, quant);
          __self.DShard.GetShard(quant);
          if (!Core.CheckInventory(req.Name, quant)) {
            Core.Logger("Not enough Darkness Shards (Daily) try again tomarrow.", true);
          }
          break;
        case "Flame-Forged Metal":
          if (!Bot.Quests.IsAvailable(793)) {
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(6975);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("underworld", "Frozen Pyromancer", "Stolen Flame");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Soul-Forged Metal":
          if (!Bot.Quests.IsAvailable(793)) {
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(6977);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("underworld", "Frozen Pyromancer", "Pyromancer Soul Shard");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionPyromancerMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
