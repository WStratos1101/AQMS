// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/DarkHandMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Legion/Various/WorthyOfTheBlade.js");

var DarkHandMerge = globalThis.DarkHandMerge = class DarkHandMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get WB() { return __singleton("WorthyBlade"); }
  set WB(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Death Badge", "Bone Sigil", "Legion Token", "Essence of Blade Master", "Primarch\u0027s Trophy"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.WB.WorthyOfTheBlade();
    this.Adv.StartBuyAllMerge("legionarena", 1693, findIngredients, buyOnlyThis, buyMode);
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
        case "Death Badge":
          Core.EquipClass(ClassType.Solo);
          if (Core.isCompletedBefore(793)) {
            Core.RegisterQuests(6742);
            Core.AddDrop("Bone Sigil");
          }
          Core.HuntMonster("legionarena", "Legion Fiend Rider", req.Name, quant, false);
          Core.CancelRegisteredQuests();
          break;
        case "Bone Sigil":
          Core.FarmingLogger(req.Name, quant);
          if (Core.isCompletedBefore(793)) {
            Core.Logger("Legion Fiend Rider - Bone Sigil");
            Core.EquipClass(ClassType.Solo);
            Core.RegisterQuests(6742);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("legionarena", "Legion Fiend Rider", "Undead Rider Defeated");
              Bot.Wait.ForPickup(req.Name);
            }
          } else {
            Core.Logger("Legions Finest - Bone Sigil");
            Core.EquipClass(ClassType.Farm);
            Core.RegisterQuests(6741);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.KillMonster("legionarena", "r4", "Left", "*", "Legion\u0027s Finest Defeated", 8);
              Bot.Wait.ForPickup(req.Name);
            }
          }
          Core.CancelRegisteredQuests();
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Essence of Blade Master":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("underworld", "Blade Master", "Essence of Blade Master", quant, false);
          break;
        case "Primarch\u0027s Trophy":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Dodge);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(10052, "bosschallenge", "Colossal Primarch");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkHandMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
