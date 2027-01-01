// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/TrygveMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");

var TrygveMerge = globalThis.TrygveMerge = class TrygveMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get HB() { return __singleton("CoreHollowbornStory"); }
  set HB(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Vindicator Badge", "Silver Vindicator Recruit", "Silver Vindicator Hood", "Silver Vindicator Sword", "Silver Vindicator Soldier", "Silver Vindicator Helm", "Silver Vindicator Blade", "Silver Vindicator Bow", "Dawn Vindicator Lieutenant", "Dawn Vindicator Lieutenant Helm "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.HB.Trygve();
    this.Adv.StartBuyAllMerge("trygve", 2054, findIngredients, buyOnlyThis, buyMode);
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
        case "Vindicator Badge":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8299);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("trygve", "r3", "Left", "Blood Eagle", "Eagle Heart", 8);
            Core.KillMonster("trygve", "r4", "Left", "Rune Boar", "Boar Heart", 8);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("trygve", "Gramiel", "Vindicator Seal");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Silver Vindicator Sword":
        case "Silver Vindicator Swords":
        case "Silver Vindicator Hood":
        case "Silver Vindicator Recruit":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("trygve", "Vindicator Recruit", req.Name, quant, req.Temp);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Silver Vindicator Blade":
        case "Silver Vindicator Helm":
        case "Silver Vindicator Soldier":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("trygve", "Vindicator Soldier", req.Name, quant, req.Temp);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Dawn Vindicator Lieutenant Helm":
        case "Dawn Vindicator Lieutenant":
        case "Silver Vindicator Bow":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("trygve", "Gramiel", req.Name, quant, req.Temp);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TrygveMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
