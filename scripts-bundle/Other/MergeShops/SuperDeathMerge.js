// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/SuperDeathMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/SuperDeath.js");

var SuperDeathMerge = globalThis.SuperDeathMerge = class SuperDeathMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get SuperDeath() { return __singleton("SuperDeath"); }
  set SuperDeath(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Fame Token", "Yergen\u0027s HeroSmash Trophy "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.SuperDeath.StoryLine();
    this.Adv.StartBuyAllMerge("superdeath", 1992, findIngredients, buyOnlyThis, buyMode);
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
        case "Fame Token":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8033);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("superdeath", "Cave Yeti", "Normal Monsters Defeated", 5);
            Core.HuntMonster("superdeath", "Shadow Mutant", "Shadow Monsters Defeated", 5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Yergen\u0027s HeroSmash Trophy":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("superdeath", "Super Death", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SuperDeathMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
