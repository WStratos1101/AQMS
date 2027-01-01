// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/MergeShops/NeotowerMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");

var NeotowerMerge = globalThis.NeotowerMerge = class NeotowerMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get HB() { return __singleton("CoreHollowbornStory"); }
  set HB(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Vindicator Crest", "Vindicator Assassin Dirk", "Dawn Vindication Tome", "Dawn Vindication Spellbooks", "Dawn Vindication Grimoires"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.HB.NeoTower();
    this.Adv.StartBuyAllMerge("neotower", 2474, findIngredients, buyOnlyThis, buyMode);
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
        case "Vindicator Crest":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9865);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterMapID("neotower", 12, "Vindicated Blades");
            Core.HuntMonsterMapID("neotower", 17, "Vindicated Chain");
            Core.HuntMonsterMapID("neotower", 28, "Vindicated Scripture");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Vindicator Assassin Dirk":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonsterMapID("neotower", 12, req.Name, 1, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Dawn Vindication Grimoires":
        case "Dawn Vindication Spellbooks":
        case "Dawn Vindication Tome":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.KillMonster("neotower", "r10", "left", 28, req.ID, quant, req.Temp);
            Bot.Wait.ForPickup(req.ID);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NeotowerMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
