// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/VulcarsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/SoulSand.js");
if (typeof Include === "function") Include("Legion/Various/LegionBonfire.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/LetitBurn(SoulEssence).js");

var VulcarsMerge = globalThis.VulcarsMerge = class VulcarsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get SSand() { return __singleton("AnotherOneBitesTheDust"); }
  set SSand(_v) {}
  get LetItBurn() { return __singleton("LetItBurn"); }
  set LetItBurn(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Soul Sand", "Legion Token", "Soul Essence", "Legion Undead Visor "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("underworld", 1985, findIngredients, buyOnlyThis, buyMode);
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
        case "Soul Sand":
          __self.SSand.SoulSand(quant);
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Soul Essence":
          __self.LetItBurn.SoulEssence(quant);
          break;
        case "Legion Undead Visor":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(7992);
            Core.HuntMonster("dagefortress", "Grrrberus", "Grrberus\u0027 Flame");
            __self.SSand.SoulSand(3);
            Core.EnsureCompleteChoose(7992, [req.Name]);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VulcarsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
