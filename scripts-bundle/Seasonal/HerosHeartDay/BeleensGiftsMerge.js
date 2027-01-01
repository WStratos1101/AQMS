// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/BeleensGiftsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BeleensGiftsMerge = globalThis.BeleensGiftsMerge = class BeleensGiftsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Beleen\u0027s Gratitude", "Townspeople\u0027s Affection", "Astice\u0027s Claw"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("canalshore", 1833, findIngredients, buyOnlyThis, buyMode);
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
        case "Beleen\u0027s Gratitude":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          if (Core.IsMember) {
            Core.RegisterQuests(7355);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("canalshore", "Fishwing", "Fishwing Defeated", 6, false);
              Core.HuntMonster("canalshore", "MerSiren", "MerSiren Defeated", 8, false);
              Bot.Wait.ForPickup(req.Name);
            }
          } else {
            Core.RegisterQuests(7351);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("canalshore", "Water Elemental", "Water Elemental Defeated", 5, false);
              Bot.Wait.ForPickup(req.Name);
            }
          }
          Core.CancelRegisteredQuests();
          break;
        case "Townspeople\u0027s Affection":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          if (Core.IsMember) {
            Core.RegisterQuests(7355);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("canalshore", "Fishwing", "Fishwing Defeated", 6, false);
              Core.HuntMonster("canalshore", "MerSiren", "MerSiren Defeated", 8, false);
              Bot.Wait.ForPickup(req.Name);
            }
          } else {
            Core.RegisterQuests(7350);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("canalshore", "Trapped Snack", "Civilian Rescued", 4, false);
              Core.HuntMonster("canalshore", "MerSiren", "MerSiren Defeated", 5, false);
              Bot.Wait.ForPickup(req.Name);
            }
          }
          Core.CancelRegisteredQuests();
          break;
        case "Astice\u0027s Claw":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          if (Core.IsMember) {
            Core.RegisterQuests(7356);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("canalshore", "Astice", "Broken Claw", false);
              Bot.Wait.ForPickup(req.Name);
            }
          } else {
            Core.RegisterQuests(7352);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("canalshore", "Astice", "Astice Defeated", false);
              Bot.Wait.ForPickup(req.Name);
            }
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeleensGiftsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
