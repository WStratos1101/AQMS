// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/DageRecruitMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/Legion/DarkWarLegionandNation.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var DageRecruitMerge = globalThis.DageRecruitMerge = class DageRecruitMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get DWLaN() { return __singleton("DarkWarLegionandNation"); }
  set DWLaN(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Dark Victory Seal", "Legion Token", "Underworld Asgardian Helm", "Underworld Asgardian Cape", "Underworld Asgardian Sword", "Underworld Asgardian Mace", "Underworld DeathSpine", "Underworld Oni\u0027s Blade", "Underworld Oni\u0027s Blades", "Underworld Oni\u0027s Naginata "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DWLaN.DarkWarLegion();
    this.Adv.StartBuyAllMerge("dagerecruit", 2119, findIngredients, buyOnlyThis, buyMode);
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
        case "Dark Victory Seal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8576);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if (!__self.Story.QuestProgression(8576)) {
              Core.EnsureAccept(8576);
              Core.HuntMonster("dagerecruit", "Dark Makai", "Dark Makai Defeated", 6);
              Core.HuntMonster("dagerecruit", "Dreadfiend", "Dreadfiend Defeated", 6);
              Core.HuntMonster("dagerecruit", "Bloodfiend", "Bloodfiend Defeated", 6);
              Core.HuntMonster("dagerecruit", "Infernal Fiend", "Infernal Fiend Defeated", 6);
              Core.EnsureComplete(8576);
            }
            Core.HuntMonster("dagerecruit", "Dark Makai", "Dark Makai Defeated", 6);
            Core.HuntMonster("dagerecruit", "Dreadfiend", "Dreadfiend Defeated", 6);
            Core.HuntMonster("dagerecruit", "Bloodfiend", "Bloodfiend Defeated", 6);
            Core.HuntMonster("dagerecruit", "Infernal Fiend", "Infernal Fiend Defeated", 6);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Legion Token":
          Core.FarmingLogger(req.Name, quant);
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Underworld Asgardian Helm":
        case "Underworld Asgardian Cape":
        case "Underworld Asgardian Sword":
        case "Underworld DeathSpine":
        case "Underworld Asgardian Mace":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dagerecruit", "Hebimaru", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Underworld Oni\u0027s Naginata":
        case "Underworld Oni\u0027s Blade":
        case "Underworld Oni\u0027s Blades":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dagerecruit", "Nuckelavee", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DageRecruitMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
