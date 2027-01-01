// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BloodTitanMerge[mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/TitanAttack.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var BloodTitanMerge = globalThis.BloodTitanMerge = class BloodTitanMerge {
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
  get Tas() { return __singleton("TitanAttackStory"); }
  set Tas(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Blood Titan Token"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Tas.DoAll();
    this.Adv.StartBuyAllMerge("classhallc", 617, findIngredients, buyOnlyThis, buyMode);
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
        case "Blood Titan Token":
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(Array.from((Core.EnsureLoad(9253).Requirements || []).map((item => item.Name)).Concat((Core.EnsureLoad(2908).Requirements || []).map((item => item.Name))) || []));
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9253);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if (!Core.CheckInventory("Blood Titan\u0027s Tribute")) {
              Core.EnsureAccept(2908);
              Core.HuntMonster("bloodtitan", "Blood Titan", "Blood Titan\u0027s Phial", 1, false, false);
              Core.HuntMonster("titandrakath", "Titan Drakath", "Titanic Drakath\u0027s Blood", 1, false, false);
              Core.HuntMonster("desoloth", "Desoloth", "Desoloth\u0027s Blood", 1, false, false);
              Core.HuntMonster("ultracarnax", "Ultra-Carnax", "Ultra Carnax\u0027s Blood", 1, false, false);
              Core.EnsureComplete(2908);
              Bot.Wait.ForPickup("Blood Titan\u0027s Tribute");
            }
            Core.HuntMonster("bloodtitan", "Ultra Blood Titan", "Ultra Blood Titan Defeated", 1, false, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BloodTitanMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
