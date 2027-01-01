// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/DageChallengeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Legion/HeadOfTheLegionBeast.js");
if (typeof Include === "function") Include("Story/Legion/DageChallengeStory.js");

var DageChallengeMerge = globalThis.DageChallengeMerge = class DageChallengeMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Circles() { return __singleton("SevenCircles"); }
  set Circles(_v) {}
  get HOTLB() { return __singleton("HeadoftheLegionBeast"); }
  set HOTLB(_v) {}
  get DageChallenge() { return __singleton("DageChallengeStory"); }
  set DageChallenge(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Underworld Laurel", "Underworld Medal", "Underworld Accolade", "Avarice of the Legion\u0027s Skull", "Avarice of the Legion\u0027s Hood", "Dage the Evil Insignia"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Legion.SoulForgeHammer();
    this.Circles.CirclesWar();
    this.DageChallenge.DageChallengeQuests();
    this.Adv.StartBuyAllMerge("dage", 2118, findIngredients, buyOnlyThis, buyMode);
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
        case "Underworld Laurel":
          while ((!Bot.ShouldStop() && !Core.CheckInventory("Underworld Laurel", quant))) {
            Core.EnsureAccept(8544);
            Core.HuntMonster("Dage", "Dage the Evil", "Dage Dueled");
            Core.EnsureComplete(8544);
            Bot.Wait.ForPickup("Underworld Laurel");
          }
          break;
        case "Underworld Medal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory("Underworld Medal", quant))) {
            Core.EnsureAccept(8545);
            __self.Legion.ApprovalAndFavor(0, 200);
            __self.Legion.ObsidianRock(10);
            __self.HOTLB.SoulsHeresy(30);
            Core.EnsureComplete(8545);
            Bot.Wait.ForPickup("Underworld Medal");
          }
          break;
        case "Underworld Accolade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(8546);
            Core.HuntMonster("legionarena", "legion fiend rider", "Fiend Rider\u0027s Approval");
            Core.HuntMonster("frozenlair", "lich lord", "Lich Lord\u0027s Approval");
            Core.HuntMonster("dagefortress", "Grrrberus", "Grrrberus\u0027s Grr Grrr");
            Core.EnsureComplete(8546);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Avarice of the Legion\u0027s Hood":
        case "Avarice of the Legion\u0027s Skull":
          Core.AddDrop("Avarice of the Legion\u0027s Hood", "Avarice of the Legion\u0027s Skull");
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("dage", "Dage the Evil", req.Name, quant, req.Temp);
          break;
        case "Dage the Evil Insignia":
          if (!Core.CheckInventory(req.Name, quant)) {
            Core.Logger(`Player does not have required amount of insignias [x${quant}]`, true);
          }
          Core.Logger(`Insignias [x${quant}] found, continuing`);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DageChallengeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
