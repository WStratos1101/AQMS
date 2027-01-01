// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/AluteaNurseryMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/LowTideStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/AluteaNursery.js");

var AluteaNurseryMerge = globalThis.AluteaNurseryMerge = class AluteaNurseryMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get AN() { return __singleton("AluteaNursery"); }
  set AN(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Sea Salt", "Naval Guard", "Naval Guard\u0027s Tricorn \u002B Hair", "Naval Guard\u0027s Tricorn \u002B Locks", "Naval Guard\u0027s Cutlass", "Naval Guard\u0027s Cutlasses", "Naval Guard\u0027s Rapier", "Naval Guard\u0027s Rapiers", "DeepSea Star Pirate", "DeepSea Star Pirate\u0027s Hair", "DeepSea Star Pirate\u0027s Locks", "DeepSea Star Pirate\u0027s Morph", "DeepSea Star Pirate\u0027s Morph \u002B Locks", "DeepSea Star Pirate\u0027s Light Gun", "DeepSea Star Pirate\u0027s Light Guns", "Naval Guard\u0027s ArmBlade", "DeepSea Smol Wave "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AN.DoAll();
    this.Adv.StartBuyAllMerge("aluteanursery", 2168, findIngredients, buyOnlyThis, buyMode);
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
        case "Sea Salt":
        case "Naval Guard":
        case "Naval Guard\u0027s Tricorn \u002B Hair":
        case "Naval Guard\u0027s Tricorn \u002B Locks":
        case "Naval Guard\u0027s Cutlass":
        case "Naval Guard\u0027s Cutlasses":
        case "Naval Guard\u0027s Rapier":
        case "Naval Guard\u0027s Rapiers":
        case "Naval Guard\u0027s ArmBlade":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(8858);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("aluteanursery", "Last Alutian", "Angler Antena");
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("aluteanursery", "Stagnant Water", "Stale Seawater", 6);
            Core.HuntMonster("aluteanursery", "Bone Crustacean", "Pale Shell", 6);
          }
          Core.CancelRegisteredQuests();
          break;
        case "DeepSea Star Pirate":
        case "DeepSea Star Pirate\u0027s Hair":
        case "DeepSea Star Pirate\u0027s Locks":
        case "DeepSea Star Pirate\u0027s Morph":
        case "DeepSea Star Pirate\u0027s Morph \u002B Locks":
        case "DeepSea Star Pirate\u0027s Light Gun":
        case "DeepSea Star Pirate\u0027s Light Guns":
        case "DeepSea Smol Wave":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("aluteanursery", "Last Alutian", req.Name, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AluteaNurseryMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
