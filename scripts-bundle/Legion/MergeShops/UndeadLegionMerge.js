// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/UndeadLegionMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Legion/InfiniteLegionDarkCaster.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise3.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise4.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");

var UndeadLegionMerge = globalThis.UndeadLegionMerge = class UndeadLegionMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get LR() { return __singleton("CoreLR"); }
  set LR(_v) {}
  get LegionExercise3() { return __singleton("LegionExercise3"); }
  set LegionExercise3(_v) {}
  get LegionExercise4() { return __singleton("LegionExercise4"); }
  set LegionExercise4(_v) {}
  get DBoN() { return __singleton("DragonBladeofNulgath"); }
  set DBoN(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Legion Token", "Frosted Falchion", "Judgement Scythe", "Judgement Hammer", "Cursed Scimitar", "Essence of the Undead Legend", "Shadow Shroud", "DragonBlade of Nulgath", "Fallen MonsterHunter", "Fallen MonsterHunter Helm", "Fallen MonsterHunter Cape", "Fallen MonsterHunter Sword", "Exalted Crown", "Death\u0027s Requiem Staff"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("underworld", 238, findIngredients, buyOnlyThis, buyMode);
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
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Frosted Falchion":
          __self.Adv.BuyItem("BlindingSnow", 236, req.Name);
          break;
        case "Judgement Scythe":
          __self.LegionExercise4.Exercise(["Judgement Scythe", "Legion Token"]);
          break;
        case "Judgement Hammer":
          __self.LegionExercise3.Exercise(["Judgement Hammer", "Legion Token"]);
          break;
        case "Cursed Scimitar":
          __self.Adv.BuyItem("SandSea", 242, req.Name);
          break;
        case "Essence of the Undead Legend":
          if (!Core.isSeasonalMapActive("DarkBirthday")) {
            Core.Logger(`${req.Name} Is seasonal item from Dage's Dark Birthday Shop, failing over to next item`);
            return;
          }
          Core.Logger("\u0022DarkBirthday\u0022 is a seasonal map available during dage\u0027s birthday");
          __self.Adv.BuyItem("DarkBirthday", 376, req.Name);
          break;
        case "Shadow Shroud":
          __self.Daily.ShadowShroud();
          if (!Core.CheckInventory(req.Name, quant)) {
            Core.Logger(`Not enough "Shadow Shroud", please do the daily ${(15 - Bot.Inventory.GetQuantity("Shadow Shroud"))} more times (not today)`, true);
          }
          break;
        case "DragonBlade of Nulgath":
          __self.DBoN.GetDragonBlade(true);
          break;
        case "Fallen MonsterHunter":
        case "Fallen MonsterHunter Helm":
        case "Fallen MonsterHunter Cape":
        case "Fallen MonsterHunter Sword":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("DeepForest", "Aberrant Horror", req.Name, false);
          break;
        case "Exalted Crown":
          __self.LR.ExaltedCrown();
          break;
        case "Death\u0027s Requiem Staff":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("cocytusbarracks", "Maleagant", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UndeadLegionMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
