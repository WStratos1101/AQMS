// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BadmoonMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/GiantTaleStory.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");
if (typeof Include === "function") Include("Story/ShadowSlayerK.js");
if (typeof Include === "function") Include("Other/Various/ShadowslayerSummoningRitual.js");
if (typeof Include === "function") Include("Other/Various/ShadowslayerSummoningRitual2.js");
if (typeof Include === "function") Include("Other/MergeShops/ShadowSlayerKMerge.js");

var BadmoonMerge = globalThis.BadmoonMerge = class BadmoonMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get SSR() { return __singleton("ShadowslayerSummoningRitual"); }
  set SSR(_v) {}
  get ssr2() { return __singleton("ShadowslayerSummoningRitual2"); }
  set ssr2(_v) {}
  get SSKM() { return __singleton("ShadowSlayerKMerge"); }
  set SSKM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Lunate Sigil", "Darkovian Hunter", "Darkovia Hunter\u0027s Cowl", "Iron Dussack", "ShadowSlayer\u0027s Apprentice", "Antiquated Shadow Hair", "Antiquated Shadow Locks", "Antiquated Shadow Hat", "Antiquated Shadow Hat \u002B Locks", "Zealous Claymore", "Zealous Censer", "Shadowslayer Relic Sword"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("badmoon", 2470, findIngredients, buyOnlyThis, buyMode);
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
        case "Lunate Sigil":
          __self.ssr2.LunateSigil(quant);
          break;
        case "Darkovia Hunter\u0027s Cowl":
        case "Iron Dussack":
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.KillMonster("badmoon", "r5", "left", "hunter", req.Name, quant, req.Temp);
          break;
        case "Darkovian Hunter":
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Bot.Quests.UpdateQuest(9844);
          Core.HuntMonster("badmoon", "Twisted Hunter", req.Name, quant, req.Temp);
          break;
        case "ShadowSlayer\u0027s Apprentice":
        case "Antiquated Shadow Hair":
        case "Antiquated Shadow Locks":
        case "Antiquated Shadow Hat":
        case "Antiquated Shadow Hat \u002B Locks":
          __self.SSKM.BuyAllMerge(req.Name);
          break;
        case "Zealous Claymore":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("techdungeon", "Kalron the Cryptborg", req.Name, quant, req.Temp, false);
          break;
        case "Zealous Censer":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("stonewood", "BioKnight", req.Name, quant, req.Temp, false);
          break;
        case "Shadowslayer Relic Sword":
          Core.FarmingLogger(req.Name, quant);
          __self.SSR.GetAll(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BadmoonMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
