// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/ZodasMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/Zoda.js");

var ZodasMerge = globalThis.ZodasMerge = class ZodasMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Z() { return __singleton("Zoda"); }
  set Z(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Light Blade of the Rebellion", "Zorblatt\u0027s Pizza Slice", "Dark Blade of the Fifth", "Chaos Blade of the Imperium"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Z.Storyline();
    this.Adv.StartBuyAllMerge("zorbaspalace", 2133, findIngredients, buyOnlyThis, buyMode);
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
        case "Light Blade of the Rebellion":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.GoodREP();
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8648);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Z.AssembledSword();
            Core.HuntMonster("greed", "Goregold", "Goregold Resisted", false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Zorblatt\u0027s Pizza Slice":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8651);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("zorbaspit", "Zorblatt", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dark Blade of the Fifth":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.EvilREP();
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8649);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Z.AssembledSword();
            Core.HuntMonster("murdermoon", "Fifth Sepulchure", "Fifth Sepulchure Defeated", false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Chaos Blade of the Imperium":
          Core.FarmingLogger(req.Name, quant);
          __self.Farm.ChaosREP();
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8650);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Z.AssembledSword();
            Core.HuntMonster("ledgermayne", "Ledgermayne", "Ledgermayne Defeated", false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ZodasMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
