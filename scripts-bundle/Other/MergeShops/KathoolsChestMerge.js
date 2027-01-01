// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/KathoolsChestMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/AgeofRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Other/MergeShops/UndineCommissaryMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SeaviewSouvenirsMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/TwilightZoneMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/AbyssalZoneMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/TrenchObserveMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SeaVoiceMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/MidnightZoneMerge.js");

var KathoolsChestMerge = globalThis.KathoolsChestMerge = class KathoolsChestMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get MZM() { return __singleton("MidnightZoneMerge"); }
  set MZM(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get UCM() { return __singleton("UndineCommissaryMerge"); }
  set UCM(_v) {}
  get SSM() { return __singleton("SeaviewSouvenirsMerge"); }
  set SSM(_v) {}
  get TZM() { return __singleton("TwilightZoneMerge"); }
  set TZM(_v) {}
  get AZM() { return __singleton("AbyssalZoneMerge"); }
  set AZM(_v) {}
  get TOM() { return __singleton("TrenchObserveMerge"); }
  set TOM(_v) {}
  get SVM() { return __singleton("SeaVoiceMerge"); }
  set SVM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Remnant of the Deep", "Ashray Villager", "Undine Defence Director", "Evacuation Protocol Suit", "Ashray Elf Warden", "DeepWater Drow", "Midnight Glaucus Sage", "Elven Heritage Guardian", "Kathool Acolyte", "Adeptus Relic", "Adeptus Kathooli Hair", "Adeptus Kathooli Locks", "MindSmasher Blade", "MindSmasher Blades", "Psychic Domination Spear", "Psychic Domination Spears"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!(Core.BankingBlackList || []).includes("Elven Heritage Guardian")) {
      (Core.BankingBlackList.push("Elven Heritage Guardian"));
    }
    this.Adv.StartBuyAllMerge("kathooldepths", 2322, findIngredients, buyOnlyThis, buyMode);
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
        case "Remnant of the Deep":
        case "Adeptus Relic":
        case "Adeptus Kathooli Hair":
        case "Adeptus Kathooli Locks":
        case "MindSmasher Blade":
        case "MindSmasher Blades":
        case "Psychic Domination Spear":
        case "Psychic Domination Spears":
          Core.Logger((`${req.Name}` + " requires ultra boss, you need to prefarm it yourself."));
          break;
        case "Ashray Villager":
          __self.SSM.BuyAllMerge(req.Name);
          break;
        case "Undine Defence Director":
          __self.UCM.BuyAllMerge(req.Name);
          break;
        case "Evacuation Protocol Suit":
          __self.TZM.BuyAllMerge(req.Name);
          break;
        case "Ashray Elf Warden":
          __self.AZM.BuyAllMerge(req.Name);
          break;
        case "DeepWater Drow":
          __self.TOM.BuyAllMerge(req.Name);
          break;
        case "Midnight Glaucus Sage":
          __self.SVM.BuyAllMerge(req.Name);
          break;
        case "Elven Heritage Guardian":
          __self.MZM.BuyAllMerge(req.Name);
          break;
        case "Kathool Acolyte":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("deepchaos", "Kathool", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KathoolsChestMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
