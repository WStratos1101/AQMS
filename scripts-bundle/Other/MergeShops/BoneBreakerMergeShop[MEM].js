// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BoneBreakerMergeShop[MEM].cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BonebreakerMerge = globalThis.BonebreakerMerge = class BonebreakerMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["BoneBreaker Medallion"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if ((!Core.IsMember || !Core.CheckInventory("BoneBreaker Fortress Map"))) {
      Core.Logger("Membership Required.");
      return;
    }
    this.Adv.StartBuyAllMerge("bonebreak", 1051, findIngredients, buyOnlyThis, buyMode);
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
        case "BoneBreaker Medallion":
          Core.FarmingLogger(req.Name, quant);
          while (((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant)) && __self.Daily.CheckDailyv2(3898))) {
            Core.EnsureAccept(3898);
            Core.HuntMonster("bonebreak", "Undead Berserker", "Warrior Defeated", 5);
            Core.EnsureComplete(3898);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.ToBank(Core.QuestRewards(3898));
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BonebreakerMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
