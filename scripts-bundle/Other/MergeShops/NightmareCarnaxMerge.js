// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/NightmareCarnaxMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/DarkCarnax.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Nation/Various/Archfiend.js");
if (typeof Include === "function") Include("Good/BLoD/2UltimateBlindingLightofDestiny.js");

var NightmareCarnaxMerge = globalThis.NightmareCarnaxMerge = class NightmareCarnaxMerge {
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
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DarkCarnax() { return __singleton("DarkCarnaxStory"); }
  set DarkCarnax(_v) {}
  get NSOD() { return __singleton("CoreNSOD"); }
  set NSOD(_v) {}
  get AF() { return __singleton("ArchFiend"); }
  set AF(_v) {}
  get uBLOD() { return __singleton("UltimateBLoD"); }
  set uBLOD(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Synthetic Viscera", "Carnax Essence", "Perfect Orochi Scales", "Energized Aura", "Abyssal Contract", "Purified Undead Dragon Essence", "Overwhelmed Axe"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DarkCarnax.Storyline(true);
    this.Adv.StartBuyAllMerge("darkcarnax", 2170, findIngredients, buyOnlyThis, buyMode);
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
        case "Synthetic Viscera":
          __self.DarkCarnax.SyntheticViscera(quant);
          break;
        case "Carnax Essence":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("aqlesson", "Carnax", req.Name, quant, false);
          break;
        case "Perfect Orochi Scales":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("shadowfortress", "r12", "Bottom", "*", req.Name, quant, false);
          break;
        case "Energized Aura":
          __self.NSOD.EnergizedAura();
          break;
        case "Abyssal Contract":
          __self.AF.AbyssalContract();
          break;
        case "Purified Undead Dragon Essence":
          __self.uBLOD.PurifiedUndeadDragonEssence();
          break;
        case "Overwhelmed Axe":
          __self.uBLOD.OverwhelmedAxe();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NightmareCarnaxMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
