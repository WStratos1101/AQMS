// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/SoulForgeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Legion/SwordMaster.js");
if (typeof Include === "function") Include("Legion/YamiNoRonin/CoreYnR.js");

var SoulForgeMerge = globalThis.SoulForgeMerge = class SoulForgeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get YnR() { return __singleton("CoreYnR"); }
  set YnR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Legion Token", "Yami", "Folded Steel", "Platinum Paragon Medal", "Dage\u0027s Favor"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    Core.DL_Enable();
    this.Legion.SoulForgeHammer();
    this.Adv.StartBuyAllMerge("underworld", 577, findIngredients, buyOnlyThis, buyMode);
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
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}` + ((shouldStop ? " Please report the issue" : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Yami":
          __self.YnR.Yami(quant);
          break;
        case "Folded Steel":
          __self.YnR.FoldedSteel();
          break;
        case "Platinum Paragon Medal":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("underworld", 238, "Platinum Paragon Medal", quant);
          break;
        case "Dage\u0027s Favor":
          __self.Legion.ApprovalAndFavor(0, quant);
          break;
        case "Obsidian Rock":
          __self.Legion.ObsidianRock(quant);
          break;
        case "Solidified Soul":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(2743);
          while (!Core.CheckInventory(req.Name, req.Quantity)) {
            Core.HuntMonster("ShadowFallInvasion", "Bone Creeper", "Shards of a Soul", 10, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SoulForgeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
