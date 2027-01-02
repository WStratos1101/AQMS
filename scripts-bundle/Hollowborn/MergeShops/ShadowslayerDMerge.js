// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/MergeShops/ShadowslayerDMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");

var ShadowslayerDMerge = globalThis.ShadowslayerDMerge = class ShadowslayerDMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get CHBS() { return __singleton("CoreHollowbornStory"); }
  set CHBS(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Hollow Essence", "Hollowborn Vampire Fang", "Hollowborn Lycan Claw", "Hollowborn Lycan Morph", "Hollowborn Vampire Lord Mask", "Noble Hollowborn Vampire Wings"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CHBS.ShadowslayerD();
    this.Adv.StartBuyAllMerge("hbchallenge", 2369, findIngredients, buyOnlyThis, buyMode);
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
        case "Hollow Essence":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9487);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("hbchallenge", "Sentient Hollow", "Hollow Essence", 9);
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Hollowborn Vampire Fang":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9488);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("hbchallenge", "Hollowborn Vampire", "Shattered Fang");
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Hollowborn Lycan Claw":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9489);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("hbchallenge", "Hollowborn Lycan", "Chipped Claw");
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Hollowborn Lycan Morph":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("hbchallenge", "Hollowborn Lycan", req.Name, quant, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Hollowborn Vampire Lord Mask":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("hbchallenge", "Sentient Hollow", req.Name, quant, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Noble Hollowborn Vampire Wings":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("hbchallenge", "Hollowborn Vampire", req.Name, quant, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowslayerDMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
